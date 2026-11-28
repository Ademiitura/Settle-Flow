import { getAddress, getNetwork, isConnected, requestAccess } from "@stellar/freighter-api";

export const WALLET_STORAGE_KEY = "settleflow-stellar-wallet";

async function withTimeout(promise, message, timeoutMs = 8000) {
  let timeoutId;
  try {
    return await Promise.race([
      promise,
      new Promise((resolve, reject) => {
        timeoutId = setTimeout(() => reject(new Error(message)), timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timeoutId);
  }
}

function throwWalletError(error, fallback) {
  if (!error) return;
  const message = typeof error === "string" ? error : error.message;
  throw new Error(message || fallback);
}

export async function connectFreighter() {
  const connection = await withTimeout(
    isConnected(),
    "Freighter did not respond. Install or enable the browser extension and try again.",
  );
  throwWalletError(connection.error, "Could not check Freighter connection.");
  if (!connection.isConnected) {
    throw new Error("Freighter was not detected. Install or enable the Freighter browser extension.");
  }

  const access = await withTimeout(
    requestAccess(),
    "Freighter did not approve the request. Check the wallet prompt and try again.",
    120000,
  );
  throwWalletError(access.error, "Freighter access was not approved.");
  if (!access.address) throw new Error("Freighter did not return a Stellar address.");

  const network = await withTimeout(
    getNetwork(),
    "Freighter did not return its network. Check the wallet extension and try again.",
  );
  throwWalletError(network.error, "Could not read the wallet network.");
  if (network.networkPassphrase !== "Test SDF Network ; September 2015") {
    throw new Error("Switch Freighter to Stellar Testnet before connecting.");
  }

  return { address: access.address, network: network.network };
}

export async function restoreFreighter() {
  const savedWallet = JSON.parse(localStorage.getItem(WALLET_STORAGE_KEY) || "null");
  if (!savedWallet?.address) return null;

  const connection = await withTimeout(
    isConnected(),
    "Freighter did not respond. Install or enable the browser extension and try again.",
  );
  throwWalletError(connection.error, "Could not check Freighter connection.");
  if (!connection.isConnected) return null;

  const [access, network] = await Promise.all([
    withTimeout(getAddress(), "Freighter did not return the authorized address."),
    withTimeout(getNetwork(), "Freighter did not return its network."),
  ]);
  throwWalletError(access.error, "Could not read the authorized Stellar address.");
  throwWalletError(network.error, "Could not read the wallet network.");
  if (access.address !== savedWallet.address) return null;
  if (network.networkPassphrase !== "Test SDF Network ; September 2015") return null;

  return { address: access.address, network: network.network };
}

export async function getTestnetXlmBalance(address) {
  const response = await fetch(
    `https://horizon-testnet.stellar.org/accounts/${encodeURIComponent(address)}`,
    { signal: AbortSignal.timeout(10000) },
  );
  if (!response.ok) {
    if (response.status === 404) return "0.0000000";
    throw new Error("Could not load the Testnet XLM balance.");
  }
  const account = await response.json();
  return account.balances.find((balance) => balance.asset_type === "native")?.balance || "0.0000000";
}