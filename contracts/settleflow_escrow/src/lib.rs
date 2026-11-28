#![no_std]

#[cfg(test)]
extern crate std;

use soroban_sdk::{
    contract, contracterror, contractevent, contractimpl, contracttype, Address, Env, MuxedAddress,
    Vec,
};

pub const TESTNET_NATIVE_XLM_SAC: &str = "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC";
const LEDGERS_BEFORE_TTL_RENEWAL: u32 = 100_000;
const PERSISTENT_TTL_LEDGERS: u32 = 518_400;
const MAX_MILESTONES: u32 = 10;

#[contracterror]
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub enum EscrowError {
    AlreadyInitialized = 1,
    NotInitialized = 2,
    InvalidAmount = 3,
    InvalidMilestones = 4,
    TooManyMilestones = 5,
    ClientAndProviderMustDiffer = 6,
    EscrowNotFound = 7,
    Unauthorized = 8,
    AlreadyFunded = 9,
    NotFunded = 10,
    MilestoneNotFound = 11,
    MilestoneAlreadyReleased = 12,
    InsufficientEscrowBalance = 13,
    IdExhausted = 14,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum EscrowStatus {
    Created,
    Funded,
    Complete,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Milestone {
    pub id: u32,
    pub amount: i128,
    pub released: bool,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Escrow {
    pub id: u64,
    pub client: Address,
    pub provider: Address,
    pub total_amount: i128,
    pub funded_amount: i128,
    pub released_amount: i128,
    pub remaining_amount: i128,
    pub funded: bool,
    pub milestones: Vec<Milestone>,
}

#[contractevent(topics = ["escrow_created"], data_format = "single-value")]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct EscrowCreated {
    #[topic]
    pub escrow_id: u64,
    pub amount: i128,
}

#[contractevent(topics = ["escrow_funded"], data_format = "single-value")]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct EscrowFunded {
    #[topic]
    pub escrow_id: u64,
    pub amount: i128,
}

#[contractevent(topics = ["milestone_approved"], data_format = "single-value")]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct MilestoneApproved {
    #[topic]
    pub escrow_id: u64,
    #[topic]
    pub milestone_id: u32,
    pub amount: i128,
}

#[contractevent(topics = ["xlm_released"], data_format = "single-value")]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct XlmReleased {
    #[topic]
    pub escrow_id: u64,
    #[topic]
    pub milestone_id: u32,
    pub amount: i128,
}

#[contracttype]
#[derive(Clone)]
enum DataKey {
    Admin,
    TokenAddress,
    NextEscrowId,
    Escrow(u64),
}

#[contract]
pub struct SettleFlowEscrow;

#[contractimpl]
impl SettleFlowEscrow {
    /// Atomically initializes contract state during deployment.
    pub fn __constructor(env: Env, admin: Address) {
        admin.require_auth();
        let storage = env.storage().instance();
        storage.set(&DataKey::Admin, &admin);
        storage.set(&DataKey::NextEscrowId, &0_u64);
        storage.set(
            &DataKey::TokenAddress,
            &Address::from_str(&env, TESTNET_NATIVE_XLM_SAC),
        );
        storage.extend_ttl(LEDGERS_BEFORE_TTL_RENEWAL, PERSISTENT_TTL_LEDGERS);
    }

    pub fn create_escrow(
        env: Env,
        client: Address,
        provider: Address,
        total_amount: i128,
        allocations: Vec<i128>,
    ) -> Result<u64, EscrowError> {
        Self::require_initialized(&env)?;
        client.require_auth();

        if client == provider {
            return Err(EscrowError::ClientAndProviderMustDiffer);
        }
        if total_amount <= 0 {
            return Err(EscrowError::InvalidAmount);
        }
        if allocations.is_empty() {
            return Err(EscrowError::InvalidMilestones);
        }
        if allocations.len() > MAX_MILESTONES {
            return Err(EscrowError::TooManyMilestones);
        }

        let mut sum = 0_i128;
        let mut milestones = Vec::new(&env);
        for (index, amount) in allocations.iter().enumerate() {
            if amount <= 0 {
                return Err(EscrowError::InvalidMilestones);
            }
            sum = sum
                .checked_add(amount)
                .ok_or(EscrowError::InvalidMilestones)?;
            milestones.push_back(Milestone {
                id: index as u32,
                amount,
                released: false,
            });
        }
        if sum != total_amount {
            return Err(EscrowError::InvalidMilestones);
        }

        let storage = env.storage().instance();
        let id = storage
            .get::<_, u64>(&DataKey::NextEscrowId)
            .ok_or(EscrowError::NotInitialized)?;
        let next_id = id.checked_add(1).ok_or(EscrowError::IdExhausted)?;
        let escrow = Escrow {
            id,
            client,
            provider,
            total_amount,
            funded_amount: 0,
            released_amount: 0,
            remaining_amount: 0,
            funded: false,
            milestones,
        };
        storage.set(&DataKey::NextEscrowId, &next_id);
        Self::store_escrow(&env, &escrow);
        EscrowCreated {
            escrow_id: id,
            amount: total_amount,
        }
        .publish(&env);
        Ok(id)
    }

    pub fn fund_escrow(env: Env, escrow_id: u64, client: Address) -> Result<(), EscrowError> {
        client.require_auth();
        let mut escrow = Self::load_escrow(&env, escrow_id)?;
        if escrow.client != client {
            return Err(EscrowError::Unauthorized);
        }
        if escrow.funded {
            return Err(EscrowError::AlreadyFunded);
        }

        let token = Self::token_address(&env)?;
        let contract_address = env.current_contract_address();
        soroban_sdk::token::TokenClient::new(&env, &token).transfer(
            &client,
            &MuxedAddress::from(&contract_address),
            &escrow.total_amount,
        );

        escrow.funded = true;
        escrow.funded_amount = escrow.total_amount;
        escrow.remaining_amount = escrow.total_amount;
        Self::store_escrow(&env, &escrow);
        EscrowFunded {
            escrow_id,
            amount: escrow.total_amount,
        }
        .publish(&env);
        Ok(())
    }

    pub fn approve_milestone(
        env: Env,
        escrow_id: u64,
        milestone_id: u32,
        client: Address,
    ) -> Result<(), EscrowError> {
        client.require_auth();
        let mut escrow = Self::load_escrow(&env, escrow_id)?;
        if escrow.client != client {
            return Err(EscrowError::Unauthorized);
        }
        if !escrow.funded {
            return Err(EscrowError::NotFunded);
        }

        if milestone_id >= escrow.milestones.len() {
            return Err(EscrowError::MilestoneNotFound);
        }
        let mut milestone = escrow.milestones.get(milestone_id).unwrap();
        if milestone.id != milestone_id {
            return Err(EscrowError::MilestoneNotFound);
        }
        if milestone.released {
            return Err(EscrowError::MilestoneAlreadyReleased);
        }
        if milestone.amount > escrow.remaining_amount
            || milestone.amount > escrow.funded_amount - escrow.released_amount
        {
            return Err(EscrowError::InsufficientEscrowBalance);
        }

        let token = Self::token_address(&env)?;
        let contract_address = env.current_contract_address();
        soroban_sdk::token::TokenClient::new(&env, &token).transfer(
            &contract_address,
            &MuxedAddress::from(&escrow.provider),
            &milestone.amount,
        );

        milestone.released = true;
        escrow.milestones.set(milestone_id, milestone.clone());
        escrow.released_amount += milestone.amount;
        escrow.remaining_amount -= milestone.amount;
        Self::store_escrow(&env, &escrow);

        MilestoneApproved {
            escrow_id,
            milestone_id,
            amount: milestone.amount,
        }
        .publish(&env);
        XlmReleased {
            escrow_id,
            milestone_id,
            amount: milestone.amount,
        }
        .publish(&env);
        Ok(())
    }

    pub fn get_escrow(env: Env, escrow_id: u64) -> Result<Escrow, EscrowError> {
        Self::load_escrow(&env, escrow_id)
    }

    pub fn get_milestone(
        env: Env,
        escrow_id: u64,
        milestone_id: u32,
    ) -> Result<Milestone, EscrowError> {
        let escrow = Self::load_escrow(&env, escrow_id)?;
        if milestone_id >= escrow.milestones.len() {
            return Err(EscrowError::MilestoneNotFound);
        }
        escrow
            .milestones
            .get(milestone_id)
            .ok_or(EscrowError::MilestoneNotFound)
    }

    pub fn total_escrow_amount(env: Env, escrow_id: u64) -> Result<i128, EscrowError> {
        Ok(Self::load_escrow(&env, escrow_id)?.total_amount)
    }

    pub fn amount_funded(env: Env, escrow_id: u64) -> Result<i128, EscrowError> {
        Ok(Self::load_escrow(&env, escrow_id)?.funded_amount)
    }

    pub fn amount_released(env: Env, escrow_id: u64) -> Result<i128, EscrowError> {
        Ok(Self::load_escrow(&env, escrow_id)?.released_amount)
    }

    pub fn remaining_escrow_balance(env: Env, escrow_id: u64) -> Result<i128, EscrowError> {
        Ok(Self::load_escrow(&env, escrow_id)?.remaining_amount)
    }

    pub fn escrow_status(env: Env, escrow_id: u64) -> Result<EscrowStatus, EscrowError> {
        let escrow = Self::load_escrow(&env, escrow_id)?;
        if !escrow.funded {
            Ok(EscrowStatus::Created)
        } else if escrow.remaining_amount == 0 {
            Ok(EscrowStatus::Complete)
        } else {
            Ok(EscrowStatus::Funded)
        }
    }

    pub fn native_xlm_sac(env: Env) -> Result<Address, EscrowError> {
        Self::token_address(&env)
    }
}

impl SettleFlowEscrow {
    fn require_initialized(env: &Env) -> Result<(), EscrowError> {
        env.storage()
            .instance()
            .extend_ttl(LEDGERS_BEFORE_TTL_RENEWAL, PERSISTENT_TTL_LEDGERS);
        if env.storage().instance().has(&DataKey::Admin) {
            Ok(())
        } else {
            Err(EscrowError::NotInitialized)
        }
    }

    fn token_address(env: &Env) -> Result<Address, EscrowError> {
        env.storage()
            .instance()
            .extend_ttl(LEDGERS_BEFORE_TTL_RENEWAL, PERSISTENT_TTL_LEDGERS);
        env.storage()
            .instance()
            .get(&DataKey::TokenAddress)
            .ok_or(EscrowError::NotInitialized)
    }

    fn load_escrow(env: &Env, escrow_id: u64) -> Result<Escrow, EscrowError> {
        env.storage()
            .instance()
            .extend_ttl(LEDGERS_BEFORE_TTL_RENEWAL, PERSISTENT_TTL_LEDGERS);
        let key = DataKey::Escrow(escrow_id);
        let escrow = env
            .storage()
            .persistent()
            .get(&key)
            .ok_or(EscrowError::EscrowNotFound)?;
        env.storage().persistent().extend_ttl(
            &key,
            LEDGERS_BEFORE_TTL_RENEWAL,
            PERSISTENT_TTL_LEDGERS,
        );
        Ok(escrow)
    }

    fn store_escrow(env: &Env, escrow: &Escrow) {
        let key = DataKey::Escrow(escrow.id);
        env.storage().persistent().set(&key, escrow);
        env.storage().persistent().extend_ttl(
            &key,
            LEDGERS_BEFORE_TTL_RENEWAL,
            PERSISTENT_TTL_LEDGERS,
        );
    }
}

#[cfg(test)]
mod test;
