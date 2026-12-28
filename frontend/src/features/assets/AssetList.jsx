import { useState } from "react";
import AssetCard from "./AssetCard.jsx";

const AssetList = ({ assets, statusById, onSelect }) => {
  console.log("render: AssetList");

  const [reversed, setReversed] = useState(false);
  const visibleAssets = reversed ? [...assets].reverse() : assets;

  return (
    <section>
      <h2>Assets ({assets.length})</h2>
      <button type="button" onClick={() => setReversed(!reversed)}>
        Reverse
      </button>
      {visibleAssets.map((asset, index) => (
        <AssetCard
          key={index}
          asset={asset}
          status={statusById[asset.id]}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
};

export default AssetList;