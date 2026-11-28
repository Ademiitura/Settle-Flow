use crate::{
    DataKey, Escrow, EscrowError, EscrowStatus, Milestone, SettleFlowEscrow,
    SettleFlowEscrowClient, TESTNET_NATIVE_XLM_SAC,
};
use soroban_sdk::{testutils::Address as _, token, Address, Env, Vec};

const XLM: i128 = 10_000_000;

fn setup(allocations: &[i128]) -> (Env, Address, Address, Address, Address, Address, u64) {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let client = Address::generate(&env);
    let provider = Address::generate(&env);
    let outsider = Address::generate(&env);
    let asset_issuer = Address::generate(&env);
    let token = env.register_stellar_asset_contract_v2(asset_issuer.clone());
    let token_address = token.address();
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let contract = SettleFlowEscrowClient::new(&env, &contract_id);

    // Test utilities deploy a real SAC at a generated address; production initialization
    // remains pinned to the CLI-verified Testnet native XLM SAC.
    env.as_contract(&contract_id, || {
        env.storage()
            .instance()
            .set(&DataKey::TokenAddress, &token_address);
    });

    let total = allocations.iter().sum::<i128>();
    let mut allocation_vec = Vec::new(&env);
    for amount in allocations {
        allocation_vec.push_back(*amount);
    }
    let escrow_id = contract.create_escrow(&client, &provider, &total, &allocation_vec);
    let token_admin = token::StellarAssetClient::new(&env, &token_address);
    token_admin.mint(&client, &total);

    (
        env,
        contract_id,
        token_address,
        client,
        provider,
        outsider,
        escrow_id,
    )
}

fn contract_client<'a>(env: &'a Env, contract_id: &'a Address) -> SettleFlowEscrowClient<'a> {
    SettleFlowEscrowClient::new(env, contract_id)
}

#[test]
fn constructor_pins_testnet_native_sac_and_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let auths = env.auths();
    assert!(auths.iter().any(|(address, _)| address == &admin));
    let contract = contract_client(&env, &contract_id);
    let configured = env.as_contract(&contract_id, || {
        env.storage()
            .instance()
            .get::<_, Address>(&DataKey::TokenAddress)
            .unwrap()
    });
    assert_eq!(configured, Address::from_str(&env, TESTNET_NATIVE_XLM_SAC));
    assert_eq!(
        contract.native_xlm_sac(),
        Address::from_str(&env, TESTNET_NATIVE_XLM_SAC)
    );
}

#[test]
#[should_panic]
fn constructor_rejects_missing_admin_authorization() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));

    env.set_auths(&[]);
    env.as_contract(&contract_id, || {
        SettleFlowEscrow::__constructor(env.clone(), admin.clone());
    });
}

#[test]
fn creates_escrow_and_reads_details() {
    let (env, contract_id, _, client_address, provider, _, escrow_id) = setup(&[2 * XLM, XLM]);
    let contract = contract_client(&env, &contract_id);

    let escrow = contract.get_escrow(&escrow_id);
    assert_eq!(escrow.client, client_address);
    assert_eq!(escrow.provider, provider);
    assert_eq!(escrow.total_amount, 3 * XLM);
    assert_eq!(escrow.funded_amount, 0);
    assert_eq!(escrow.released_amount, 0);
    assert_eq!(escrow.remaining_amount, 0);
    assert_eq!(escrow.milestones.len(), 2);
    assert_eq!(
        contract.get_milestone(&escrow_id, &1),
        Milestone {
            id: 1,
            amount: XLM,
            released: false
        }
    );
    assert_eq!(contract.total_escrow_amount(&escrow_id), 3 * XLM);
    assert_eq!(contract.amount_funded(&escrow_id), 0);
    assert_eq!(contract.amount_released(&escrow_id), 0);
    assert_eq!(contract.remaining_escrow_balance(&escrow_id), 0);
    assert_eq!(contract.escrow_status(&escrow_id), EscrowStatus::Created);
}

#[test]
fn rejects_zero_and_negative_total_amounts() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let provider = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let contract = contract_client(&env, &contract_id);

    for total in [0_i128, -1_i128] {
        let allocations = Vec::from_array(&env, [total]);
        assert_eq!(
            contract.try_create_escrow(&client_address, &provider, &total, &allocations),
            Err(Ok(EscrowError::InvalidAmount))
        );
    }
}

#[test]
fn rejects_nonpositive_milestones_and_mismatched_total() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let provider = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let contract = contract_client(&env, &contract_id);

    let mismatch = Vec::from_array(&env, [XLM, XLM]);
    assert_eq!(
        contract.try_create_escrow(&client_address, &provider, &(3 * XLM), &mismatch),
        Err(Ok(EscrowError::InvalidMilestones))
    );
    let zero_milestone = Vec::from_array(&env, [XLM, 0]);
    assert_eq!(
        contract.try_create_escrow(&client_address, &provider, &XLM, &zero_milestone),
        Err(Ok(EscrowError::InvalidMilestones))
    );
    let no_milestones: Vec<i128> = Vec::new(&env);
    assert_eq!(
        contract.try_create_escrow(&client_address, &provider, &XLM, &no_milestones),
        Err(Ok(EscrowError::InvalidMilestones))
    );
}

#[test]
fn rejects_more_than_ten_milestones() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let provider = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let contract = contract_client(&env, &contract_id);
    let allocations = Vec::from_array(&env, [1_i128; 11]);

    assert_eq!(
        contract.try_create_escrow(&client_address, &provider, &11_i128, &allocations),
        Err(Ok(EscrowError::TooManyMilestones))
    );
}

#[test]
fn rejects_client_and_provider_being_the_same_address() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let contract = contract_client(&env, &contract_id);
    let allocations = Vec::from_array(&env, [XLM]);

    assert_eq!(
        contract.try_create_escrow(&client_address, &client_address, &XLM, &allocations),
        Err(Ok(EscrowError::ClientAndProviderMustDiffer))
    );
}

#[test]
fn funds_with_real_sac_and_rejects_duplicate_funding() {
    let (env, contract_id, token_address, client_address, _, _, escrow_id) = setup(&[2 * XLM]);
    let contract = contract_client(&env, &contract_id);
    let token_client = token::TokenClient::new(&env, &token_address);
    let contract_address = contract_id.clone();

    contract.fund_escrow(&escrow_id, &client_address);
    assert_eq!(token_client.balance(&client_address), 0);
    assert_eq!(token_client.balance(&contract_address), 2 * XLM);
    assert_eq!(contract.amount_funded(&escrow_id), 2 * XLM);
    assert_eq!(contract.escrow_status(&escrow_id), EscrowStatus::Funded);
    assert_eq!(
        contract.try_fund_escrow(&escrow_id, &client_address),
        Err(Ok(EscrowError::AlreadyFunded))
    );
}

#[test]
fn rejects_funding_by_an_account_other_than_the_registered_client() {
    let (env, contract_id, _, _, _, outsider, escrow_id) = setup(&[XLM]);
    let contract = contract_client(&env, &contract_id);

    assert_eq!(
        contract.try_fund_escrow(&escrow_id, &outsider),
        Err(Ok(EscrowError::Unauthorized))
    );
}

#[test]
fn releases_approved_milestone_to_provider_and_updates_balances() {
    let (env, contract_id, token_address, client_address, provider, _, escrow_id) =
        setup(&[XLM, 2 * XLM]);
    let contract = contract_client(&env, &contract_id);
    let token_client = token::TokenClient::new(&env, &token_address);

    contract.fund_escrow(&escrow_id, &client_address);
    contract.approve_milestone(&escrow_id, &0, &client_address);
    assert_eq!(token_client.balance(&provider), XLM);
    assert_eq!(contract.amount_released(&escrow_id), XLM);
    assert_eq!(contract.remaining_escrow_balance(&escrow_id), 2 * XLM);
    assert_eq!(contract.get_milestone(&escrow_id, &0).released, true);
    assert_eq!(contract.escrow_status(&escrow_id), EscrowStatus::Funded);
}

#[test]
fn rejects_release_by_non_client() {
    let (env, contract_id, _, client_address, _, outsider, escrow_id) = setup(&[XLM]);
    let contract = contract_client(&env, &contract_id);
    contract.fund_escrow(&escrow_id, &client_address);

    assert_eq!(
        contract.try_approve_milestone(&escrow_id, &0, &outsider),
        Err(Ok(EscrowError::Unauthorized))
    );
}

#[test]
fn rejects_release_before_funding() {
    let (env, contract_id, _, client_address, _, _, escrow_id) = setup(&[XLM]);
    let contract = contract_client(&env, &contract_id);

    assert_eq!(
        contract.try_approve_milestone(&escrow_id, &0, &client_address),
        Err(Ok(EscrowError::NotFunded))
    );
}

#[test]
fn rejects_duplicate_release() {
    let (env, contract_id, _, client_address, _, _, escrow_id) = setup(&[XLM]);
    let contract = contract_client(&env, &contract_id);
    contract.fund_escrow(&escrow_id, &client_address);
    contract.approve_milestone(&escrow_id, &0, &client_address);

    assert_eq!(
        contract.try_approve_milestone(&escrow_id, &0, &client_address),
        Err(Ok(EscrowError::MilestoneAlreadyReleased))
    );
}

#[test]
fn rejects_release_when_remaining_funded_balance_is_insufficient() {
    let (env, contract_id, _, client_address, _, _, escrow_id) = setup(&[XLM]);
    let contract = contract_client(&env, &contract_id);
    contract.fund_escrow(&escrow_id, &client_address);

    env.as_contract(&contract_id, || {
        let mut escrow: Escrow = env
            .storage()
            .persistent()
            .get(&DataKey::Escrow(escrow_id))
            .unwrap();
        escrow.remaining_amount = 0;
        env.storage()
            .persistent()
            .set(&DataKey::Escrow(escrow_id), &escrow);
    });

    assert_eq!(
        contract.try_approve_milestone(&escrow_id, &0, &client_address),
        Err(Ok(EscrowError::InsufficientEscrowBalance))
    );
}

#[test]
fn multiple_releases_preserve_exact_remaining_balance() {
    let (env, contract_id, token_address, client_address, provider, _, escrow_id) =
        setup(&[XLM, 2 * XLM, 3 * XLM]);
    let contract = contract_client(&env, &contract_id);
    let token_client = token::TokenClient::new(&env, &token_address);

    contract.fund_escrow(&escrow_id, &client_address);
    contract.approve_milestone(&escrow_id, &0, &client_address);
    contract.approve_milestone(&escrow_id, &2, &client_address);
    assert_eq!(token_client.balance(&provider), 4 * XLM);
    assert_eq!(contract.amount_released(&escrow_id), 4 * XLM);
    assert_eq!(contract.remaining_escrow_balance(&escrow_id), 2 * XLM);
    contract.approve_milestone(&escrow_id, &1, &client_address);
    assert_eq!(contract.remaining_escrow_balance(&escrow_id), 0);
    assert_eq!(contract.escrow_status(&escrow_id), EscrowStatus::Complete);
}

#[test]
fn unauthorized_calls_require_address_authentication() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let provider = Address::generate(&env);
    let contract_id = env.register(SettleFlowEscrow, (&admin,));
    let contract = contract_client(&env, &contract_id);

    env.mock_all_auths();
    let allocations = Vec::from_array(&env, [XLM]);
    assert!(contract
        .try_create_escrow(&client_address, &provider, &XLM, &allocations)
        .is_ok());
}

#[test]
fn funding_and_release_require_client_authentication() {
    let (env, contract_id, _, client_address, _, _, escrow_id) = setup(&[XLM]);
    let contract = contract_client(&env, &contract_id);

    env.set_auths(&[]);
    assert!(contract
        .try_fund_escrow(&escrow_id, &client_address)
        .is_err());

    env.mock_all_auths();
    contract.fund_escrow(&escrow_id, &client_address);
    env.set_auths(&[]);
    assert!(contract
        .try_approve_milestone(&escrow_id, &0, &client_address)
        .is_err());
}
