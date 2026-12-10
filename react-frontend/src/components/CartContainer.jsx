import CartGrid from "./CartGrid.jsx";
import CheckoutForm from "./CheckoutForm.jsx";

export default function CartContainer({ products=[], cartItemList = [], srcList = {},
    onIncrement, onDecrement, onRemove, handleSubmitCheckout }) {
    return(
        <>
        <main className="cart-page-container">
        <h1 className="cart-page-title">Cart</h1>
        <div className="cart-wrapper">

            <CartGrid 
                products={products}
                cartItemList={cartItemList} srcList={srcList}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onRemove={onRemove}
            />
            <CheckoutForm handleSubmitCheckout={handleSubmitCheckout}/>

        </div>
        </main>

        </>
    );
}