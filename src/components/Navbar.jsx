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
    `text-[15px] font-bold uppercase tracking-widest transition-all ${
      isActive ? "text-emerald-500 border-b-2 border-emerald-500 pb-1" : "text-zinc-500 hover:text-emerald-500"
    }`;

  const handleCategoryClick = (categorySlug) => {
    navigate(`/products?category=${categorySlug}`);
    setIsDropdownOpen(false);
  };

  return (
    <nav className="bg-white/60 dark:bg-zinc-950/60 backdrop-blur-2xl saturate-150 border-b border-white/20 dark:border-zinc-800/50 sticky top-0 z-100 transition-all duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-linear-to-tr from-emerald-500 via-emerald-600 to-emerald-700 rounded-[18px] flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-emerald-500/30">
              <span className="text-white font-black text-2xl drop-shadow-sm">G</span>
            </div>
            <span className="text-2xl font-black text-zinc-900 dark:text-white tracking-[-0.04em] flex flex-col leading-none transition-colors">
              GALAXY<span className="text-emerald-500  tracking-normal font-black">RETAIL</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            <NavLink to="/" className={navLinkStyles} end>Home</NavLink>
            <NavLink to="/products" className={navLinkStyles}>Products</NavLink>
            
            {/* Categories Dropdown */}
            <div className="relative group">
              <button 
                onMouseEnter={() => setIsDropdownOpen(true)}
                className="text-[15px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-all uppercase tracking-widest flex items-center gap-2"
              >
                Categories
                <svg className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div 
                  onMouseLeave={() => setIsDropdownOpen(false)}
                  className="absolute top-full left-0 mt-4 w-72 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-3xl border border-white/20 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-5 grid grid-cols-1 gap-2 animate-in fade-in slide-in-from-top-4 duration-500 rounded-4xl"
                >
                  {categories.slice(0, 10).map((cat, idx) => {
                    const slug = typeof cat === 'string' ? cat : cat.slug;
                    const name = typeof cat === 'string' ? cat : cat.name;
                    return (
                        <button 
                          key={idx}
                          onClick={() => handleCategoryClick(slug)}
                          className="text-left px-5 py-3 rounded-2xl text-sm font-bold text-zinc-500 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/50 hover:text-emerald-500 dark:hover:text-emerald-400 transition-all uppercase tracking-wider"
                        >
                          {name}
                        </button>
                    );
                  })}
                  <Link 
                    to="/products" 
                    className="mt-2 border-t border-stone-50 dark:border-zinc-700 pt-3 text-center text-xs font-black text-emerald-500 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 tracking-widest uppercase"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    View All Categories
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* User Interface Features */}
          <div className="flex items-center space-x-6">
            
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleDarkMode}
              className="p-3 rounded-2xl bg-stone-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:scale-110 active:scale-95 transition-all shadow-sm"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Wishlist Link */}
            <NavLink to="/wishlist" className={({ isActive }) => 
              `relative group p-3 rounded-2xl transition-all ${
                isActive ? "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400" : "hover:bg-stone-50 dark:hover:bg-zinc-800 text-zinc-400 hover:text-pink-500"
              }`
            }>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg animate-bounce">
                        {wishlist.length}
                    </span>
                )}
            </NavLink>

            {/* Shopping Cart Link */}
            <NavLink to="/cart" className={({ isActive }) => 
              `relative group p-3 rounded-2xl transition-all shadow-emerald-500/20 active:scale-95 ${
                isActive ? "bg-emerald-600 shadow-xl" : "bg-emerald-500 hover:bg-emerald-600 shadow-xl"
              }`
            }>
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-700 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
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