import CartCell from "./CartCell.jsx";
import fallbackImg from "../assets/img/fallback.jpg";

export default function CartGrid({cartItemList=[], srcList={}}){
    return(
        <>
        <div className="cart-grid">
            { cartItemList.map((item) => (
                < CartCell 
                    item={item} 
                    imageSource={srcList[item.prod_id] ?? fallbackImg}
                />
            ))}
        </div>
        </>
    );
}