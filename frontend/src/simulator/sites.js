export const sites = [
  { id: "north-ridge", name: "North Ridge" },
  { id: "east-dune", name: "East Dune" },
  { id: "amber-plain", name: "Amber Plain" },
];

function makeAssets({ prefix, start, count, siteId, type, ratedKw }) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${String(start + i).padStart(3, "0")}`,
    siteId,
    type,
    ratedKw,
  }));
}

export const assets = [
  ...makeAssets({ prefix: "T", start: 1, count: 15, siteId: "north-ridge", type: "turbine", ratedKw: 2000 }),
  ...makeAssets({ prefix: "T", start: 16, count: 5, siteId: "east-dune", type: "turbine", ratedKw: 3000 }),
  ...makeAssets({ prefix: "S", start: 1, count: 10, siteId: "amber-plain", type: "inverter", ratedKw: 500 }),
];

export const statusById = {
  ...Object.fromEntries(assets.map((asset) => [asset.id, "running"])),
  "T-003": "fault",
  "T-017": "stopped",
};