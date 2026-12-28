import AssetCard from "../features/assets/AssetCard.jsx";

const asset = {
  id: "T-014",
  siteId: "north-ridge",
  type: "turbine",
  ratedKw: 2000,
};

export default function App() {
  console.log("render: App");

  return (
    <main>
      <h1>Last Known Good</h1>
      <p>All data is simulated.</p>
      <AssetCard asset={asset} status="running" />
    </main>
  );
}