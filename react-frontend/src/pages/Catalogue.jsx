import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx'
import SearchBar from '../components/SearchBar.jsx';
import Filter from '../components/Filter.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import FooterGrid from '../components/FooterGrid.jsx'

import { MOCK_IMG_LIST } from '../data/mockImg.jsx'; 
import { MOCK_PRODUCTS } from '../data/mockProducts.jsx';
import { COLOURS } from '../data/colours.jsx';
import { CATEGORIES } from '../data/categories.jsx';

export default function Catalogue() {
    return(
        <>
        <Title title={'Catalogue'}/>
        <Navbar/>

        <div className="filter-container">
            <div className="filter-wrapper">
                <SearchBar/>
                {/* category filter */}
                <Filter label={"Category"} unitlist={CATEGORIES}/>
                {/* colourfilter */}
                <Filter label={"Colour"} unitlist={COLOURS}/>
                <div className="clear-filter">Clear All</div>
            </div>
            <div className="applied-filter"></div>
        </div>
        
        {/* send over product list gotten from backend */}
        <ProductGrid productList={MOCK_PRODUCTS} srcList={MOCK_IMG_LIST} />

        <FooterGrid hasLocation={false}/>
        </>
    );
}