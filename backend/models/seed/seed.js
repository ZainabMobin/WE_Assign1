import "dotenv/config";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
	prod_id: { type: Number, unique: true, index: true },
	name: { type: String, required: true, trim: true },
	description: { type: String, required: true, trim: true },
	amount_stock: { type: Number, required: true, min: 0, default: 0 },
	categories: [{ type: String, trim: true }],
	colours: [{ type: String, trim: true }],
});

const userSchema = new mongoose.Schema({
	email: { type: String, required: true, unique: true, lowercase: true, trim: true },
	password_hash: { type: String, required: true },
	role: { type: String, enum: ["student", "staff"], required: true },
});

const returnLogSchema = new mongoose.Schema({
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

const borrowItemSchema = new mongoose.Schema({
    product: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Product",
		required: true,
    },
    prod_id: { type: Number, required: true },
    product_name: { type: String, required: true, trim: true },
    qty_borrowed: { type: Number, required: true, min: 1 },
    condition_out_rating: {
		type: String,
		enum: ["EXCELLENT", "GOOD", "FAIR", "DAMAGED", "BROKEN"],
		required: true,
		default: "FAIR",
    },
    condition_out_notes: { type: String, trim: true, default: null },
    return_logs: { type: [returnLogSchema], default: [] },
});

const borrowOrderSchema = new mongoose.Schema({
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

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
const User = mongoose.models.User || mongoose.model("User", userSchema);
const BorrowOrder = mongoose.models.BorrowOrder || mongoose.model("BorrowOrder", borrowOrderSchema);

import PRODUCTS from "./seedProducts.json" with { type: "json" } ;
import USERS from "./seedUsers.json" with { type: "json" } ;

async function runSeed() {
	await mongoose.connect(process.env.MONGODB_URI);

	for (const prod of PRODUCTS) {
		await Product.updateOne({ prod_id: prod.prod_id }, { $set: prod }, { upsert: true });
	}

	for (const user of USERS) {
		await User.updateOne({ email: user.email }, { $set: user }, { upsert: true });
	}

	console.log("Seeded GearRig MongoDB collections successfully.");
	await mongoose.disconnect();
}

runSeed().catch((err) => {
	console.error("Seed error:", err);
	process.exit(1);
});