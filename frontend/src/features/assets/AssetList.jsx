import AssetCard from "./AssetCard.jsx";

const AssetList = ({ assets, statusById, selectedId, onSelect }) => {
  console.log("render: AssetList");

  return (
    <section>
      <h2>Assets ({assets.length})</h2>
      <div className="asset-grid">
      {assets.map((asset) => (
        <AssetCard
          key={asset.id}
          asset={asset}
          status={statusById[asset.id]}
          isSelected={asset.id === selectedId}
          onSelect={onSelect}
        />
      ))}
      </div>
    </section>
  );
};

export default AssetList;