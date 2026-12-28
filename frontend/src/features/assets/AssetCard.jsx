import StatusBadge from "../../shared/StatusBadge.jsx";

const AssetCard = ({ asset, status, isSelected, onSelect }) => {
  return (
    <article className={isSelected ? "asset-card is-selected" : "asset-card"}>
      <p className="asset-id">{asset.id}</p>
      <StatusBadge status={status} />
      <p>{asset.siteId}</p>
      <p>
        {asset.type}, {asset.ratedKw} kW
      </p>
      <button type="button" onClick={() => onSelect(asset.id)}>
        Details
      </button>
    </article>
  );
};

export default AssetCard;