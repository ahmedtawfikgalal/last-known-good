import AssetCard from "./AssetCard";
const AssetList = ({ assets, statusById }) => {
  return (
    <>
      <h1>Last Known Good</h1>
      <p>All data is simulated.</p>
      {assets.map((asset)=><AssetCard key={asset.id} asset={asset} status={statusById[asset.id]} />)
    }
    </>
  );
};

export default AssetList;
