// backend/controllers/productController.js
import Product from "../models/productModel.js";

// @desc   Fetch all products
// @route  GET /api/products
// @access Public
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);   // send JSON to frontend
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};
