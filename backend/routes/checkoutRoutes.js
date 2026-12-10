import express from "express";
import { checkoutOrder, CheckoutError } from "../services/orderService.js";

const router = express.Router();

router.post("/", async (req, res) => {
    console.log(`Cookies: ${req.header.cookie}`);
    const sessionUserId = req.session?.userId;
    const sessionUserEmail = req.session?.userEmail;

    if (!sessionUserId && !sessionUserEmail) {
        console.log(`Got ID: ${sessionUserId} Emial: ${sessionUserEmail}`);
        return res.status(401).json({
            ok: false,
            error: "Unauthorized",
        });
    }

    try {
        const { items, return_date } = req.body ?? {};

        const result = await checkoutOrder({
            sessionUserId,
            sessionUserEmail,
            items,
            returnDate: return_date,
        });

        return res.status(200).json(result);
    } catch (err) {
        if (err instanceof CheckoutError) {
            return res.status(err.status).json({
                ok: false,
                ...err.extra,
                error: err.message,
            });
        }

        console.error("Checkout route error:", err);
        return res.status(500).json({
            ok: false,
            error: "Checkout failed",
        });
    }
});

export default router;