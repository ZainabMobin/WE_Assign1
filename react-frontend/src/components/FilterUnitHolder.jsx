import FilterUnit from "./FilterUnit";

export default function FilterUnitHolder({ unitlist = [] }){
    return(
        <>
        <div className="filter-unit-holder">
            {unitlist.map((unit) => (
                <FilterUnit key={unit} unitvalue={unit} />
            ))}
        </div>
        </>
    );
}