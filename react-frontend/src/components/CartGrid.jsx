import CartCell from "./CartCell.jsx";

export default function CartGrid({cartItemList=[], srcList={}}){
    return(
        <>
        <div className="cart-grid">
            { cartItemList.map((item) => (
                < CartCell 
                    item={item} 
                    imageSource={srcList[item.prod_id] ?? '../assets/img/fallback.jpg'}
                />
            ))}
        </div>
        </>
    );
}