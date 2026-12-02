import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
	prod_id: { type: Number, unique: true, index: true },
	name: { type: String, required: true, trim: true },
	description: { type: String, required: true, trim: true },
	amount_stock: { type: Number, required: true, min: 0, default: 0 },
	categories: [{ type: String, trim: true }],
	colours: [{ type: String, trim: true }],
}, {
    timestamps: true
});

export default mongoose.model("Product", productSchema);