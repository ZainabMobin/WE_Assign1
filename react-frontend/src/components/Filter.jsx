import FilterUnitHolder from "./FilterUnitHolder";

export default function Filter({label, unitlist=[]}){
    return(
        <>
        <div className="component-filter" data-filter-type={label}>
            <span className="filter-label">{label}</span>
            <FilterUnitHolder unitlist={unitlist}/>
        </div>
        </>
    );

}