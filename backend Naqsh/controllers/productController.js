import Product from "../models/Product.js";
import sampleProducts from "../data/seedProducts.js";

// GET /api/products — Saare products fetch karna
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/products/:id — Ek single product fetch karna
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/products/seed — Sample products database mein daalna
export const seedDatabase = async (req, res) => {
  try {
    await Product.deleteMany();
    const createdProducts = await Product.insertMany(sampleProducts);
    res.status(201).json({
      message: "Sample products added to database!",
      count: createdProducts.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};