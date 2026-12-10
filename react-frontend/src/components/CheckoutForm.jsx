import { useState } from "react";

export default function CheckoutForm({ handleSubmitCheckout }) {
    const [email, setEmail] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    async function onSubmitForm(e) {
        e.preventDefault();
        if (!handleSubmitCheckout || submitting) return;

        setSubmitting(true);
        setFeedback(null);

        try {
            const response = await handleSubmitCheckout({ email, returnDate });

            if (response?.ok) {
                setFeedback({
                    type: "success",
                    message:
                        response.data?.message ||
                        `Order #${response.data?.order_id ?? ""} placed successfully.`,
                });
                setEmail("");
                setReturnDate("");
            } else {
                setFeedback({
                    type: "error",
                    message:
                        response?.data?.error || (response?.status === 409
                        ? "Requested quantity exceeds available stock."
                        : "Checkout failed."),
                    });
            }
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <>
        <div className="checkout-wrapper">
        <form className="checkout-form" id="checkout-form" onSubmit={onSubmitForm}>
            <div className="form-group">
            <label htmlFor="borrow-email">University Email</label>
            <input type="email" id="borrow-email" placeholder="e.g., student@nust.edu.pk"
                pattern=".+@nust\.edu\.pk" title="Please enter an email address ending in @nust.edu.pk" required
                value={email} onChange={(e) => setEmail(e.target.value)}
            />
            </div>

            <div className="form-group">
            <label htmlFor="return-date">Return Date</label>
            <input type="date" id="return-date" required
                value={returnDate} onChange={(e) => setReturnDate(e.target.value)}
            />
            </div>

            {feedback && (
            <p className={`checkout-feedback checkout-feedback--${feedback.type}`}>
                {feedback.message}
            </p>
            )}

            <button type="submit" className="checkout-submit-btn" disabled={submitting}>
                {submitting ? "Submitting..." : "Checkout"}
            </button>
        </form>
        </div>
        </>
    );
}