import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-pink-100 rounded-full mb-6 text-pink-600 animate-pulse">
          <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white transition-colors">Your wishlist is empty</h2>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400 mb-10 transition-colors">Start building your dream collection today.</p>
        <Link 
          to="/products" 
          className="bg-pink-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-pink-700 transition-all shadow-xl shadow-pink-200"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-white transition-colors">My Wishlist</h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400 transition-colors">A collection of things you've loved.</p>
        </div>
        <div className="flex items-center bg-pink-50 dark:bg-pink-900/20 px-4 py-2 rounded-2xl border border-pink-100 dark:border-pink-800 border-dashed transition-colors">
            <span className="text-pink-600 dark:text-pink-400 font-bold mr-2 text-sm transition-colors">TOTAL WISHLIST: {wishlist.length}</span>
        </div>
      </div>
      
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {wishlist.map(product => (
          <div key={product.id} className="relative group">
            <ProductCard product={product} mode="wishlist" />
          </div>
        ))}

      </div>
    </div>
  );
};

export default Wishlist;
