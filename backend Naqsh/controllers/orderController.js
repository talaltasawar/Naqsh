import Order from "../models/Order.js";

// POST /api/orders — Naya order save karna
export const createOrder = async (req, res) => {
  try {
    const { customerName, phone, address, city, items, totalAmount } = req.body;

    if (!customerName || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const order = await Order.create({
      customerName,
      phone,
      address,
      city,
      items,
      totalAmount,
    });

    res.status(201).json({ message: "Order placed successfully!", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/orders — Saare orders dekhna
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};