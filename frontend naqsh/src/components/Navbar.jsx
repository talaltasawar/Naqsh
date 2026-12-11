import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X, Search } from "lucide-react";

export default function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 font-bold flex items-center justify-center text-lg">
              N
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              NAQSH
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-slate-900 transition">
              Home
            </Link>
            <a href="/#categories" className="hover:text-slate-900 transition">
              Categories
            </a>
            <a href="/#products" className="hover:text-slate-900 transition">
              Collection
            </a>
            <a href="/#footer" className="hover:text-slate-900 transition">
              About
            </a>
          </nav>

          {/* Right Icons (Search, Cart, Mobile Hamburger) */}
          <div className="flex items-center gap-3">
            <a
              href="/#products"
              aria-label="Search products"
              className="p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition"
            >
              <Search className="w-5 h-5" />
            </a>

            <button
              aria-label="Shopping Cart"
              className="relative p-2 text-slate-700 hover:text-slate-900 rounded-full hover:bg-slate-100 transition"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-emerald-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-2">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-slate-900"
          >
            Home
          </Link>
          <a
            href="/#categories"
            onClick={() => setMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-slate-900"
          >
            Categories
          </a>
          <a
            href="/#products"
            onClick={() => setMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-slate-900"
          >
            Collection
          </a>
          <a
            href="/#footer"
            onClick={() => setMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-700 hover:text-slate-900"
          >
            About
          </a>
        </div>
      )}
    </header>
  );
}