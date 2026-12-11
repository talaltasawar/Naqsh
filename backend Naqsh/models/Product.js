import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    categoryLabel: { type: String, required: true },
    price: { type: Number, required: true },
    badge: { type: String, default: null },
    rating: { type: Number, default: 4.5 },
    sizes: [{ type: String }],
    image: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);