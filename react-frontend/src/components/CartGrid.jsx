import CartCell from "./CartCell.jsx";
import fallbackImg from "../assets/img/fallback.jpg";

export default function CartGrid({ products=[], cartItemList = [], srcList = {},
    onIncrement, onDecrement, onRemove }) {
    function getItemId(item) {
		return item?.prod_id ?? item?.id;
	}
    
    return (
        <div className="cart-grid">
        {cartItemList.map((item) => {
            const id = item.prod_id ?? item.id;
            const matchedProduct = products.find((p) => getItemId(p) === id);

            const cellItem = matchedProduct ?? item;
            // skip if cart item missing
            if (!cellItem) {
                console.error("No cart item!");
                return null;
            }
            console.log(`Got ProductList in Cart`);
            console.log(products);

            return (
                <CartCell key={id} item={cellItem} quantity={item.quantity} imageSource={srcList[id] ?? fallbackImg}
                    onIncrement={onIncrement} onDecrement={onDecrement} onRemove={onRemove}
                />
            );
        })}
        </div>
    );
}