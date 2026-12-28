import AssetList from "../features/assets/AssetList.jsx";
import { assets, statusById } from "../simulator/sites.js";

export default function App() {
  console.log("render: App");

  return (
    <main>
      <h1>Last Known Good</h1>
      <p>All data is simulated.</p>
      <AssetList assets={assets} statusById={statusById} />
    </main>
  );
}