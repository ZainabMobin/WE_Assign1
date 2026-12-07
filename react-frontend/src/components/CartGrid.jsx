import CartCell from "./CartCell.jsx";
import fallbackImg from "../assets/img/fallback.jpg";

export default function CartGrid({ cartItemList = [], srcList = {},
    onIncrement, onDecrement, onRemove }) {
    return (
        <div className="cart-grid">
        {cartItemList.map((item) => {
            const id = item.prod_id ?? item.id;
            return (
                <CartCell key={id} item={item} imageSource={srcList[item.prod_id] ?? fallbackImg}
                    onIncrement={onIncrement} onDecrement={onDecrement} onRemove={onRemove}
                />
            );
        })}
        </div>
    );
}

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