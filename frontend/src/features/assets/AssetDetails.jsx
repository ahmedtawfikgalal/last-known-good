import StatusBadge from "../../shared/StatusBadge.jsx";
import LivePower from "./LivePower.jsx";

export default function AssetDetails({ asset, status }) {
  console.log("render: AssetDetails");

  if (!asset) {
    return <p className="asset-details">Select an asset to see its details.</p>;
  }

  return (
    <section className="asset-details">
      <h2>Details: {asset.id}</h2>
      <StatusBadge status={status} />
      <p>Rated power: {asset.ratedKw} kW</p>
      <LivePower assetId={asset.id} ratedKw={asset.ratedKw} />
    </section>
  );
}
