import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-md bg-emerald-500 text-slate-950 font-bold flex items-center justify-center">
                N
              </span>
              <span className="text-lg font-bold text-white tracking-tight">
                NAQSH
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Modern lifestyle, handcrafted apparel, and artisan home pieces curated with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              Shop
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition">All Products</Link></li>
              <li><a href="/#categories" className="hover:text-white transition">Apparel</a></li>
              <li><a href="/#categories" className="hover:text-white transition">Accessories</a></li>
              <li><a href="/#categories" className="hover:text-white transition">Home Decor</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              Support
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/#footer" className="hover:text-white transition">Shipping Policy</a></li>
              <li><a href="/#footer" className="hover:text-white transition">Returns & Exchange</a></li>
              <li><a href="/#footer" className="hover:text-white transition">Track Order</a></li>
              <li><a href="/#footer" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              Get in Touch
            </h3>
            <p className="text-sm text-slate-400">Lahore, Pakistan</p>
            <p className="text-sm text-slate-400 mt-1">support@naqshstore.pk</p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>© {new Date().getFullYear()} Naqsh. All rights reserved.</p>
          <p>Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}