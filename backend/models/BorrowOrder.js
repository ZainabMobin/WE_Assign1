import mongoose from "mongoose";
import {borrowItemSchema} from "./BorrowItem.js";

export const borrowOrderSchema = new mongoose.Schema({
    order_number: { type: String, required: true, unique: true, index: true },
    status: {
        type: String,
        enum: ["PENDING", "CONFIRMED", "PARTIALLY_RETURNED", "RETURNED", "CANCELLED"],
        required: true,
        default: "PENDING",
    },
    order_date: { type: Date, required: true, default: Date.now },
    due_date: { type: Date, required: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    issue_staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    items: {
        type: [borrowItemSchema],
        validate: [(v) => Array.isArray(v) && v.length > 0, "Order must have at least one item"],
    },
});

export default mongoose.model("BorrowOrder", borrowOrderSchema);