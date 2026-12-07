export default function CartItemControl({ dataId, quantity = 1, onIncrement, onDecrement }) {
    return (
        <div className="cart-item-controls">
        <button type="button" className="qty-btn qty-dec"
            data-id={dataId} onClick={() => onDecrement?.(dataId)}
        > - </button>
        <span className="qty-display">{quantity}</span>
        <button type="button" className="qty-btn qty-inc"
            data-id={dataId} onClick={() => onIncrement?.(dataId)}
        > + </button>
        </div>
    );
}