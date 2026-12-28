import StatusBadge from "../../shared/StatusBadge"
const AssetCard = ({asset,status}) =>{
 
    return(
        <article>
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
        </article>
    )
}

export default AssetCard