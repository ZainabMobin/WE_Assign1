export default function CartItemRemoveBtn({ dataId, onRemove }) {
    return (
        <button type="button" className="cart-remove-btn" data-id={dataId}
        onClick={() => onRemove?.(dataId)} >
            ×
        </button>
    );
}