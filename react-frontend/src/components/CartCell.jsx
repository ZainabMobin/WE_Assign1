import CartItemImgBox from "./CartItemImgBox.jsx";
import CartItemInfo from "./CartItemInfo.jsx";
import CartItemControl from "./CartItemControl.jsx";
import CartItemRemoveBtn from "./CartItemRemoveBtn.jsx";

export default function CartCell({ item, quantity, imageSource, 
    onIncrement, onDecrement, onRemove }) {
    const id = item.prod_id ?? item.id;

    if (!item) return null;

    return (
        <div className="cart-cell-item">
        <CartItemImgBox imageSrc={imageSource} alt={item.name} />
        <CartItemInfo name={item.name} desc={item.description} />
        <CartItemControl
            dataId={id}
            quantity={quantity ?? 1}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
        />
        <CartItemRemoveBtn dataId={id} onRemove={onRemove} />
        </div>
    );
}