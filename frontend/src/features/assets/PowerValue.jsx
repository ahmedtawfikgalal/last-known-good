import { useSyncExternalStore } from "react";
import { getReading, subscribe } from "../../live/store.js";

export default function PowerValue({ pointId }) {
  const reading = useSyncExternalStore(subscribe, () => getReading(pointId));

  console.log("render: PowerValue", pointId);

  return <p>Power: {reading ? `${reading.value} ${reading.unit}` : "--"}</p>;
}