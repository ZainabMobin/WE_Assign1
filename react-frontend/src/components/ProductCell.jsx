import ProductActionBtn from "./ProductActionBtn.jsx";
import ProdImgBox from "./ProdImgBox.jsx";
import ProdInfo from "./ProdInfo.jsx";
import ProdAvailable from "./ProdAvailable.jsx";

export default function ProductCell({product, pathsrc, onAddToCart}){
    return(
        <>
        <div className="product-cell">
            <ProdImgBox src={pathsrc} alt={product.name}/> 
            <ProdInfo
                name={product.name}
                desc={product.description}
                categories={product.categories ?? []}
                colours={product.colours ?? []}
            />
            <ProdAvailable stock={product.amount_stock ?? 0} />
            <ProductActionBtn prodID={product.prod_id} onAdd={onAddToCart} />
        </div>
        </>
    );
}