import { Link } from "react-router-dom";
import { Star, Plus } from "lucide-react";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition flex flex-col">
      {/* Clickable Image Container */}
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900/85 text-white">
            {product.badge}
          </span>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span>{product.categoryLabel}</span>
            <span className="flex items-center gap-1 text-amber-500 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {product.rating}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="font-semibold text-slate-900 hover:text-emerald-600 transition line-clamp-1"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-base font-bold text-slate-900">
            Rs. {product.price.toLocaleString()}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white text-xs font-medium transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}