export default function SearchBar({ value = "", onChange }) {
    return(
        <>
        <div className="search-bar">
            <input type="text" name="search-input" placeholder="Product I'm looking for..." 
                value={value} onChange={onChange} />
        </div>
        </>
    );
}