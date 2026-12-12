import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

export default function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
        setSelectedSize(data.sizes?.[0] || "Standard");
      } catch {
        setError("Product load nahi ho saka.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="aspect-4/5 rounded-2xl bg-slate-200/70 animate-pulse" />
          <div className="space-y-4 py-4">
            <div className="h-6 w-28 bg-slate-200 rounded animate-pulse" />
            <div className="h-10 w-3/4 bg-slate-200 rounded animate-pulse" />
            <div className="h-8 w-36 bg-slate-200 rounded animate-pulse" />
            <div className="h-24 w-full bg-slate-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <p className="text-lg font-semibold text-slate-800">
          {error || "Product not found"}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Collection
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
        <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900/90 text-white">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div>
            <div className="flex items-center gap-3 text-sm text-slate-500 mb-2">
              <span className="uppercase tracking-wider font-semibold text-emerald-700">
                {product.categoryLabel}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-500 font-semibold">
                <Star className="w-4 h-4 fill-amber-400" />
                {product.rating} / 5.0
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {product.name}
            </h1>

            <p className="text-2xl font-bold text-slate-900 mt-3">
              Rs. {product.price.toLocaleString()}
            </p>
          </div>

          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            {product.description}
          </p>

          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2.5">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Select Size / Variant
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold border transition ${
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
          )}

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <div className="inline-flex items-center justify-between sm:justify-start gap-4 px-4 py-3 rounded-xl border border-slate-300 bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-slate-600 hover:text-slate-900"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-slate-900 w-6 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="text-slate-600 hover:text-slate-900"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => onAddToCart(product, quantity, selectedSize)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm transition shadow-sm"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Bag — Rs. {(product.price * quantity).toLocaleString()}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200 text-xs text-slate-600">
            <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-white border border-slate-100">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span className="font-medium text-slate-800">Handcrafted Quality</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-white border border-slate-100">
              <Truck className="w-5 h-5 text-emerald-600" />
              <span className="font-medium text-slate-800">Nationwide COD</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-white border border-slate-100">
              <RotateCcw className="w-5 h-5 text-emerald-600" />
              <span className="font-medium text-slate-800">7-Day Exchange</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}