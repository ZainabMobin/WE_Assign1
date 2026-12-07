import CartItemImgBox from "./CartItemImgBox.jsx";
import CartItemInfo from "./CartItemInfo.jsx";
import CartItemControl from "./CartItemControl.jsx";
import CartItemRemoveBtn from "./CartItemRemoveBtn.jsx";

export default function CartCell({ item, imageSource, 
    onIncrement, onDecrement, onRemove }) {
    const id = item.prod_id ?? item.id;

    return (
        <div className="cart-cell-item">
        <CartItemImgBox imageSrc={imageSource} alt={item.name} />
        <CartItemInfo name={item.name} desc={item.desc} />
        <CartItemControl
            dataId={id}
            quantity={item.quantity ?? 1}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
        />
        <CartItemRemoveBtn dataId={id} onRemove={onRemove} />
        </div>
    );
}