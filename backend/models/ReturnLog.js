import mongoose from "mongoose";

export const returnLogSchema = new mongoose.Schema({
    qty_returned: { type: Number, required: true, min: 1 },
    return_date: { type: Date, required: true, default: Date.now },
    condition_in_rating: {
        type: String,
        enum: ["EXCELLENT", "GOOD", "FAIR", "DAMAGED"],
        required: true,
        default: "FAIR",
    },
    condition_in_notes: { type: String, trim: true, default: null },
    receive_staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});

export default mongoose.model("ReturnLog", returnLogSchema);