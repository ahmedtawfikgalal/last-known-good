import { assets, statusById } from "./sites.js";

let seq = 0;

function makeReading(asset, ts) {
  const isRunning = statusById[asset.id] === "running";
  const value = isRunning
    ? Math.round(asset.ratedKw * (0.5 + Math.random() * 0.3))
    : 0;

  return { pointId: `${asset.id}.power`, value, unit: "kW", quality: "good", ts };
}

function makeTick() {
  const ts = Date.now();
  seq += 1;
  return { seq, readings: assets.map((asset) => makeReading(asset, ts)) };
}

export function startStream(onTick) {
  const timerId = setInterval(() => {
    onTick(makeTick());
  }, 1000);

  return ()=>{clearInterval(timerId)}
}