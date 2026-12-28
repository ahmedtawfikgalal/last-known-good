import AssetCard from "./AssetCard.jsx";

const AssetList = ({ assets, statusById, onSelect }) => {
  console.log("render: AssetList");

  return (
    <section>
      <h2>Assets ({assets.length})</h2>
      {assets.map((asset) => (
        <AssetCard
          key={asset.id}
          asset={asset}
          status={statusById[asset.id]}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
};

export default AssetList;