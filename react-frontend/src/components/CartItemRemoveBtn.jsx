export default function CartItemRemoveBtn({dataId}){
    return(
        <button className="cart-remove-btn" data-id={dataId}>
            ×
        </button>
    );
}