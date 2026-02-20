const BASE_RATES = {
  "1BHK": 6000,
  "2BHK": 9000,
  "3BHK": 13000,
  Office: 15000
};

const PER_KM_RATE = 45;
const FLOOR_RATE = 350;
const LIFT_DISCOUNT_FACTOR = 0.7;
const PACKING_ADDON = 3000;

export function estimateMovePrice({ houseSize, distanceKm, floorLevel, hasLift, packingRequired }) {
  const base = BASE_RATES[houseSize] ?? BASE_RATES["2BHK"];
  const distance = Math.max(0, Number(distanceKm) || 0);
  const floor = Math.max(0, Number(floorLevel) || 0);

  let estimate = base + distance * PER_KM_RATE + floor * FLOOR_RATE;

  if (hasLift) {
    estimate *= LIFT_DISCOUNT_FACTOR;
  }

  if (packingRequired) {
    estimate += PACKING_ADDON;
  }

  const min = Math.round(estimate * 0.9);
  const max = Math.round(estimate * 1.15);

  return {
    min,
    max
  };
}

