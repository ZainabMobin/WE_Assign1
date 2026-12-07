import CartGrid from "./CartGrid.jsx";
import CheckoutForm from "./CheckoutForm.jsx";

export default function CartContainer({ cartItemList = [], srcList = {},
    onIncrement, onDecrement, onRemove }) {
    return(
        <>
        <main className="cart-page-container">
        <h1 className="cart-page-title">Cart</h1>
        <div className="cart-wrapper">

            <CartGrid cartItemList={cartItemList} srcList={srcList}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onRemove={onRemove}
            />
            <CheckoutForm />

        </div>
        </main>

        </>
    );
}