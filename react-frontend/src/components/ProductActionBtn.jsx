
export default function ProductActionBtn({ prodID, onAdd }) {
    return (
        <button type="button" className="prod-action-btn" data-id={prodID} 
        onClick={() => onAdd?.(prodID)} >
            Add to Cart
        </button>
    );
}