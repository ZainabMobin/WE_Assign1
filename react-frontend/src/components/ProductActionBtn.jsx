export default function ProductActionBtn({ product, inCart = 0, onAdd }) {
    const soldOut = product.amount_stock <= 0;
    const allInCart = !soldOut && inCart >= product.amount_stock;

    return (
        <button type="button" className="prod-action-btn" disabled={soldOut || allInCart}
            aria-label={`Add ${product.name} to cart, ${inCart} in cart`} onClick={() => onAdd(product.prod_id)}>
            {soldOut ? "Out of stock" : allInCart ? "All in cart" : "Add to Cart"}
            {inCart > 0 && !allInCart && ` (${inCart})`}
        </button>
    );
}
