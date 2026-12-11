import { categories } from "../data/products";

export default function Categories({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Shop by Category
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Filter products by selecting a category below
          </p>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition border ${
                isActive
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
              }`}
            >
              {cat.name}{" "}
              <span
                className={`ml-1 text-xs ${
                  isActive ? "text-emerald-400" : "text-slate-400"
                }`}
              >
                ({cat.count})
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}