export default function CartItemControl({dataId}){
    return(
        <>
        <div className="cart-item-controls">
            <button className="qty-btn qty-dec" data-id={dataId}>-</button>
            <span className="qty-display">1</span>
            <button className="qty-btn qty-inc" data-id={dataId}>+</button>
        </div>
        </>
    );
}