
import express from "express";
import Product from "../models/Product.js";

const router = express.Router()

// get all products
router.get('/', async (req, res) => {
    try{
        const products = await Product.find();
        res.status(200).json({
            success: true,
            count: "products.length",
            data: products,
        })
    } catch (err) {
        console.log(`got error: ${error}`);
        res.status(500).json({
            success: false,
            message: "Failed to fetch products",
        });
    }
});

export default router;