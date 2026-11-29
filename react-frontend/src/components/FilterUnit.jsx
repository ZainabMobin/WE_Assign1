export default function FilterUnit({unitvalue}){
    return(
        <div className="filter-unit" data-value={unitvalue}>
            {unitvalue}
        </div>
    );
}