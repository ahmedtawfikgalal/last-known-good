import StatusBadge from "../../shared/StatusBadge"
const AssetCard = ({asset,status,onSelect}) =>{
 
    return(
        <article>
            {onSelect}
            <StatusBadge status={status}/>
        <p>
            {asset.id}
        </p>
         <p>
            {asset.siteId}
        </p>
         <p>
            {asset.type}
        </p>
         <p>
            {asset.ratedKw} kW
        </p>
<button type="button" onClick={()=>onSelect(asset.id)}>  details
</button>
<input placeholder="Note" />
        </article>
    )
}

export default AssetCard