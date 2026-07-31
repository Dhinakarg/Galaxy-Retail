import { NavLink, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../hooks/useCart";
import { useTheme } from "../hooks/useTheme";
import { getCategories } from "../services/api";

const Navbar = () => {
  const { cart, wishlist } = useCart();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [categories, setCategories] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    getCategories().then(res => {
      setCategories(res.data);
    }).catch(err => console.error("Error fetching categories:", err));
  }, []);

  const navLinkStyles = ({ isActive }) => 
    `text-sm font-semibold uppercase tracking-wider transition-all ${
      isActive ? "text-emerald-500 border-b-2 border-emerald-500 pb-1" : "text-zinc-500 dark:text-zinc-400 hover:text-emerald-500"
    }`;

  const handleCategoryClick = (categorySlug) => {
    navigate(`/products?category=${categorySlug}`);
    setIsDropdownOpen(false);
  };

  return (
    <nav className="bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/60 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 bg-linear-to-tr from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight transition-colors">
              GALAXY<span className="text-emerald-500 font-extrabold ml-0.5">RETAIL</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavLink to="/" className={navLinkStyles} end>Home</NavLink>
            <NavLink to="/products" className={navLinkStyles}>Products</NavLink>
            
            {/* Categories Dropdown */}
            <div className="relative group">
              <button 
                onMouseEnter={() => setIsDropdownOpen(true)}
                className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-all uppercase tracking-wider flex items-center gap-1.5"
              >
                Categories
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div 
                  onMouseLeave={() => setIsDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg p-3 grid grid-cols-1 gap-1 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  {categories.slice(0, 10).map((cat, idx) => {
                    const slug = typeof cat === 'string' ? cat : cat.slug;
                    const name = typeof cat === 'string' ? cat : cat.name;
                    return (
                        <button 
                          key={idx}
                          onClick={() => handleCategoryClick(slug)}
                          className="text-left px-4 py-2 rounded-xl text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-850 hover:text-emerald-500 dark:hover:text-emerald-450 transition-all uppercase tracking-wider"
                        >
                          {name}
                        </button>
                    );
                  })}
                  <Link 
                    to="/products" 
                    className="mt-2 border-t border-zinc-100 dark:border-zinc-805 pt-2.5 text-center text-xs font-bold text-emerald-500 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 tracking-wider uppercase"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    View All Categories
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* User Interface Features */}
          <div className="flex items-center space-x-4">
            
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 text-zinc-500 dark:text-zinc-450 hover:text-zinc-800 dark:hover:text-white transition-all shadow-xs"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Wishlist Link */}
            <NavLink to="/wishlist" className={({ isActive }) => 
              `relative p-2.5 rounded-xl border transition-all ${
                isActive 
                  ? "bg-pink-500 border-pink-500 text-white" 
                  : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200/60 dark:border-zinc-800 text-zinc-400 hover:text-pink-500"
              }`
            }>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlist.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white dark:border-zinc-950 shadow-xs">
                        {wishlist.length}
                    </span>
                )}
            </NavLink>

            {/* Shopping Cart Link */}
            <NavLink to="/cart" className={({ isActive }) => 
              `relative p-2.5 rounded-xl border transition-all ${
                isActive 
                  ? "bg-emerald-600 border-emerald-600 text-white" 
                  : "bg-emerald-500 border-emerald-500 hover:bg-emerald-600 text-white"
              }`
            }>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-700 text-white text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white dark:border-zinc-950 shadow-xs">
                  {cartItemCount}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;