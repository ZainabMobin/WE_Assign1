import Title from '../components/Title.jsx';
import Navbar from '../components/Navbar.jsx'
import SearchBar from '../components/SearchBar.jsx';
import Filter from '../components/Filter.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import FooterGrid from '../components/FooterGrid.jsx'

import imgID1 from '../assets/img/1.jpeg';
import imgID2 from '../assets/img/2.jpeg';
import imgID3 from '../assets/img/3.png';
import imgID4 from '../assets/img/4.png';
import imgID5 from '../assets/img/5.jpg';
import imgID6 from '../assets/img/6.jpg';
import imgID7 from '../assets/img/7.jpg';

const CATEGORIES = ["Staging", "Electronics", "Misc"];
const COLOURS = ["Red", "Black", "Gold", "Green", "Blue", "White"];

// src/data/mockProducts.js
export const MOCK_PRODUCTS = [
  {
    prod_id: 1,
    name: "Spotlight",
    desc: "18W golden beam, adjustable mount",
    categories: ["Electronics", "Staging"],
    colours: ["Gold"],
    stock: 17,
  },
  {
    prod_id: 2,
    name: "Flood Light",
    desc: "20W wide-angle LED, IP65 rated",
    categories: ["Electronics"],
    colours: ["White"],
    stock: 18,
  },
  {
    prod_id: 6,
    name: "RGB LED Strip",
    desc: "Flexible 5m strip",
    categories: ["Electronics", "Staging"],
    colours: ["Red", "Green", "Blue"],
    stock: 20,
  },
];

export const MOCK_IMG_LIST = {
    1: imgID1,
    2: imgID2,
    3: imgID3,
    4: imgID4,
    5: imgID5,
    6: imgID6,
    7: imgID7,
}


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