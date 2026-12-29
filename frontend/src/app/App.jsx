import { useEffect, useState } from "react";
import { startStream } from "../simulator/stream.js";
import AssetDetails from "../features/assets/AssetDetails.jsx";
import AssetList from "../features/assets/AssetList.jsx";
import { assets, statusById } from "../simulator/sites.js";
import { applyTick } from "../live/store.js";

export default function App() {
  console.log("render: App");

  const [selectedId, setSelectedId] = useState(null);
  const selectedAsset = assets.find((asset) => asset.id === selectedId);

  useEffect(() => {
    return startStream(applyTick);
  }, []);

  return (
    <main>
      <h1>Last Known Good</h1>
      <p>All data is simulated.</p>
      <AssetDetails asset={selectedAsset} status={statusById[selectedId]} />
      <AssetList
        assets={assets}
        statusById={statusById}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </main>
  );
}
