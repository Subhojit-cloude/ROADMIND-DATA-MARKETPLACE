// Mock API layer for RoadMind Data Marketplace
// Uses localStorage to persist simulation state during the demo.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const DEFAULT_CONTRIBUTIONS = [
  {
    id: 101,
    hazard_type: "pothole",
    latitude: 25.5941,
    longitude: 85.1376,
    severity: "high",
    confidence: 0.94,
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    contributor_wallet: "0xVEHICLE_WALLET",
    vehicle_id: "vehicle_1",
    reward_x402: 0.0002
  },
  {
    id: 102,
    hazard_type: "debris",
    latitude: 25.6000,
    longitude: 85.1400,
    severity: "medium",
    confidence: 0.88,
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    contributor_wallet: "0xVEHICLE_WALLET",
    vehicle_id: "vehicle_1",
    reward_x402: 0.0002
  },
  {
    id: 103,
    hazard_type: "cracked_road",
    latitude: 25.6120,
    longitude: 85.1500,
    severity: "low",
    confidence: 0.91,
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    contributor_wallet: "0xVEHICLE_WALLET",
    vehicle_id: "vehicle_1",
    reward_x402: 0.0002
  }
];

const DEFAULT_PURCHASES = [
  {
    id: 1,
    region: "bihar",
    amount_paid_x402: 0.001,
    payment_tx: "0xtx_123456",
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

// Helper to get/set data in storage
function getStorageData() {
  let contributions = localStorage.getItem("rm_contributions");
  let purchases = localStorage.getItem("rm_purchases");
  let walletStats = localStorage.getItem("rm_wallet_stats");

  if (!contributions) {
    contributions = JSON.stringify(DEFAULT_CONTRIBUTIONS);
    localStorage.setItem("rm_contributions", contributions);
  }
  if (!purchases) {
    purchases = JSON.stringify(DEFAULT_PURCHASES);
    localStorage.setItem("rm_purchases", purchases);
  }
  if (!walletStats) {
    const initialStats = {
      "0xVEHICLE_WALLET": {
        address: "0xVEHICLE_WALLET",
        balance_x402: 0.005,
        hazards_contributed: 7,
        rewards_earned_x402: 0.0014,
        spent_on_data_x402: 0.003
      }
    };
    walletStats = JSON.stringify(initialStats);
    localStorage.setItem("rm_wallet_stats", walletStats);
  }

  return {
    contributions: JSON.parse(contributions),
    purchases: JSON.parse(purchases),
    walletStats: JSON.parse(walletStats)
  };
}

function saveStorageData(data) {
  localStorage.setItem("rm_contributions", JSON.stringify(data.contributions));
  localStorage.setItem("rm_purchases", JSON.stringify(data.purchases));
  localStorage.setItem("rm_wallet_stats", JSON.stringify(data.walletStats));
}

// 1. Submit Hazard
export async function submitHazard(payload) {
  await delay(400);
  const data = getStorageData();

  const reward = 0.0002;
  const newHazard = {
    id: Date.now(),
    hazard_type: payload.hazard_type || "pothole",
    latitude: payload.latitude || 25.5941,
    longitude: payload.longitude || 85.1376,
    severity: payload.severity || "high",
    confidence: payload.confidence || 0.94,
    timestamp: new Date().toISOString(),
    vehicle_id: payload.vehicle_id || "vehicle_1",
    wallet_address: payload.wallet_address || "0xVEHICLE_WALLET",
    contributor_wallet: payload.wallet_address || "0xVEHICLE_WALLET", // standard naming
    reward_x402: reward
  };

  // Add to local contributions list
  data.contributions.unshift(newHazard);

  // Update wallet stats dynamically
  const wallet = payload.wallet_address || "0xVEHICLE_WALLET";
  if (!data.walletStats[wallet]) {
    data.walletStats[wallet] = {
      address: wallet,
      balance_x402: 0.005,
      hazards_contributed: 0,
      rewards_earned_x402: 0,
      spent_on_data_x402: 0
    };
  }

  data.walletStats[wallet].hazards_contributed += 1;
  data.walletStats[wallet].rewards_earned_x402 += reward;
  data.walletStats[wallet].balance_x402 += reward;

  saveStorageData(data);
  return newHazard;
}

// 2. Get Hazard Preview
export async function getHazardPreview(region) {
  await delay(300);
  return [
    {
      region: "bihar",
      hazard_count: 12,
      avg_severity: "high",
      price_x402: 0.001
    },
    {
      region: "patna",
      hazard_count: 7,
      avg_severity: "medium",
      price_x402: 0.001
    },
    {
      region: "gaya",
      hazard_count: 4,
      avg_severity: "low",
      price_x402: 0.001
    }
  ];
}

// 3. Query Hazards
export async function queryHazards(payload) {
  await delay(500);
  // Returns region-specific hazards
  const biharHazards = [
    {
      id: 1,
      hazard_type: "pothole",
      latitude: 25.5941,
      longitude: 85.1376,
      severity: "high",
      confidence: 0.94,
      timestamp: new Date().toISOString(),
      contributor_wallet: "0xVEHICLE_WALLET"
    },
    {
      id: 2,
      hazard_type: "debris",
      latitude: 25.6000,
      longitude: 85.1400,
      severity: "medium",
      confidence: 0.88,
      timestamp: new Date().toISOString(),
      contributor_wallet: "0xANOTHER_WALLET"
    },
    {
      id: 3,
      hazard_type: "flooding",
      latitude: 25.6105,
      longitude: 85.1250,
      severity: "high",
      confidence: 0.97,
      timestamp: new Date().toISOString(),
      contributor_wallet: "0xTHIRD_WALLET"
    }
  ];

  const patnaHazards = [
    {
      id: 21,
      hazard_type: "construction",
      latitude: 25.5890,
      longitude: 85.1500,
      severity: "medium",
      confidence: 0.90,
      timestamp: new Date().toISOString(),
      contributor_wallet: "0xVEHICLE_WALLET"
    },
    {
      id: 22,
      hazard_type: "pothole",
      latitude: 25.5992,
      longitude: 85.1321,
      severity: "low",
      confidence: 0.85,
      timestamp: new Date().toISOString(),
      contributor_wallet: "0xANOTHER_WALLET"
    }
  ];

  if (payload.region === "patna") {
    return patnaHazards;
  }
  return biharHazards;
}

// 4. Get Wallet Stats
export async function getWalletStats(address) {
  await delay(300);
  const data = getStorageData();

  // If address doesn't exist, create it with default mock data
  if (!data.walletStats[address]) {
    data.walletStats[address] = {
      address,
      balance_x402: 0.005,
      hazards_contributed: 0,
      rewards_earned_x402: 0,
      spent_on_data_x402: 0
    };
    saveStorageData(data);
  }

  return data.walletStats[address];
}

// 5. Get Contributions
export async function getContributions(address) {
  await delay(300);
  const data = getStorageData();
  // Filter contributions by address
  return data.contributions.filter(c => c.wallet_address === address || c.contributor_wallet === address);
}

// 6. Get Purchases
export async function getPurchases(address) {
  await delay(300);
  const data = getStorageData();
  return data.purchases;
}

// Additional utility helper to simulated-purchase
export async function recordPurchase(address, region, amount, tx) {
  const data = getStorageData();
  const newPurchase = {
    id: Date.now(),
    region,
    amount_paid_x402: amount,
    payment_tx: tx,
    timestamp: new Date().toISOString()
  };

  data.purchases.unshift(newPurchase);

  // Update stats
  if (data.walletStats[address]) {
    data.walletStats[address].balance_x402 -= amount;
    data.walletStats[address].spent_on_data_x402 += amount;
  }

  saveStorageData(data);
  return newPurchase;
}
