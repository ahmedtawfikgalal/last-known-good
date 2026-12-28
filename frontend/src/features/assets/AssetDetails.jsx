import StatusBadge from "../../shared/StatusBadge.jsx";

export default function AssetDetails({ asset, status }) {
  console.log("render: AssetDetails");

  if (!asset) {
    return <p>Select an asset to see its details.</p>;
  }

  return (
    <section>
      <h2>Details: {asset.id}</h2>
      <StatusBadge status={status} />
      <p>Rated power: {asset.ratedKw} kW</p>
    </section>
  );
}