export default function CheckoutForm(){
    return(
        <>
        <div className="checkout-wrapper">
        <form className="checkout-form" id="checkout-form">
            <div className="form-group">
                <label htmlFor="borrow-email">University Email</label>
                <input type="email" id="borrow-email" placeholder="e.g., student@nust.edu.pk" 
                pattern=".+@nust.edu.pk" title="Please enter an email address ending in @nust.edu.pk" required />
            </div>

            <div className="form-group">
                <label htmlFor="return-date">Return Date</label>
                <input type="date" id="return-date" required />
            </div>

            <button type="submit" className="checkout-submit-btn">Checkout</button>
        </form>
        </div>
        </>
    );
}