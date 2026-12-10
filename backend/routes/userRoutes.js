import express from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router()

router.post("/login", async (req, res) => {
    try {
        const email =
        typeof req.body?.email === "string"
            ? req.body.email.trim().toLowerCase() : "";
        
        const password = typeof req.body?.password === "string" ? req.body.password : "";

        if (!email || !password) {
            return res.status(400).json({
                ok: false,
                error: "Email and password are required",
            });
        }

        const user = await User.findOne({ email })
        .select("_id user_id email password_hash role")
        .lean();

        const storedHash = user?.password_hash ?? "";
        const isValidPassword = Boolean(user) && typeof storedHash === "string" 
            && storedHash.length > 0 && (await bcrypt.compare(password, storedHash));

        if (!isValidPassword) {
            return res.status(401).json({
                ok: false,
                error: "Invalid email or password",
            });
        }

        const resolvedUserId = user.user_id ?? user._id.toString();

        req.session.regenerate((err) => {
        if (err) {
            console.error("Session regenerate error:", err);
            return res.status(500).json({
                ok: false,
                error: "Authentication failed",
            });
        }

        req.session.userId = resolvedUserId;
        req.session.userEmail = user.email;
        if (user.role) {
            req.session.role = user.role;
        }

        if (!req.session.csrfToken) {
            req.session.csrfToken = crypto.randomBytes(32).toString("hex");
        }

        req.session.save((saveErr) => {
            if (saveErr) {
                console.error("Session save error:", saveErr);
                return res.status(500).json({
                    ok: false,
                    error: "Authentication failed",
                });
            }

            return res.status(200).json({
                ok: true,
                authorized: true,
                user: {
                    user_id: resolvedUserId,
                    email: user.email,
                    ...(user.role ? { role: user.role } : {}),
                },
                csrf_token: req.session.csrfToken,
            });
            });
            
            console.log("Checkout session:", req.session, "Raw Cookie header:", req.headers.cookie)
        });
    } catch (err) {
        console.error("GearRig login error:", err);
        return res.status(500).json({
        ok: false,
        error: "Authentication failed",
        });
    }
});

export default router;