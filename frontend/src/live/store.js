const latestByPoint = new Map();
const listeners = new Set();

export function applyTick(tick) {
  for (const reading of tick.readings) {
    latestByPoint.set(reading.pointId, reading);
  }
  listeners.forEach((listener) => listener());
}

export function getReading(pointId) {
  return latestByPoint.get(pointId);
}

export function subscribe(listener) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}