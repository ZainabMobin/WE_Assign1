import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/productApi.js';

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
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isActive = true;
        async function loadProducts(){
            try{
                setLoading(true);
                setError(null);
                const items = await fetchProducts();
                
                if (isActive)
                    setProducts(items);
            } catch(err){
                if (isActive)
                    setError(err.message || "Error could not load products");
            } finally{
                if(isActive)
                    setLoading(false);
            }
        }

        loadProducts();
        return () => {
            isActive = false;
        }
    }, []);

    function handleAddToCart(prodID) {
        const selectedProduct = products.find((p) => p.prod_id === prodID);
        if (!selectedProduct) return;
        console.log("Adding to cart:", selectedProduct);
    }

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
        
        {loading && <p className='status-msg'>Loading Equipment...</p>}
        {error && <p className='status-msg error-msg'>{error}</p>}
        {!loading && !error && (
            <ProductGrid 
                productList={products} 
                srcList={MOCK_IMG_LIST}
                onAddToCart={handleAddToCart}
            />
        )}

        <FooterGrid hasLocation={false}/>
        </>
    );
}