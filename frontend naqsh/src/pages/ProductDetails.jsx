import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, ShoppingBag, ShieldCheck, Truck, Check } from "lucide-react";
import { products } from "../data/products";

export default function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "Standard");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Product not found</h2>
        <Link to="/" className="inline-block text-emerald-600 font-medium underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Collection
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
        {/* Product Image */}
        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details & Actions */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              {product.categoryLabel}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 text-amber-500 font-semibold text-sm">
                <Star className="w-4 h-4 fill-amber-400" />
                {product.rating}
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-sm text-emerald-600 font-medium">In Stock</span>
            </div>
          </div>

          <p className="text-2xl sm:text-3xl font-bold text-slate-900">
            Rs. {product.price.toLocaleString()}
          </p>

          <p className="text-slate-600 leading-relaxed">{product.description}</p>

          {/* Size Selector */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Select Option / Size
            </label>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    selectedSize === size
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-300 hover:border-slate-900"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <div className="inline-flex items-center border border-slate-300 rounded-xl w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 text-slate-700 font-bold hover:bg-slate-100 rounded-l-xl"
              >
                -
              </button>
              <span className="px-5 py-3 font-semibold text-slate-900">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 text-slate-700 font-bold hover:bg-slate-100 rounded-r-xl"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold transition"
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart — Rs. {(product.price * quantity).toLocaleString()}
                </>
              )}
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-600" />
              Nationwide delivery in 2–4 days
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              7-day easy exchange guarantee
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}