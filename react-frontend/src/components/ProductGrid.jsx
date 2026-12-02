import ProductCell from "./ProductCell.jsx";
import fallbackImg from "../assets/img/fallback.jpg";

export default function ProductGrid({productList=[], srcList={}, onAddToCart}){
    return(
        <>
        <div className="product-wrapper">
            <div className="product-grid">

                {/* populate product cells from list */}
                {productList.map((product) => (
                    <ProductCell 
                        key={product.prod_id}
                        product={product}
                        pathsrc={srcList[product.prod_id]?? fallbackImg}
                        onAddToCart={onAddToCart}   
                    />
                ))}
                
            </div>
        </div>
        </>
    );
}