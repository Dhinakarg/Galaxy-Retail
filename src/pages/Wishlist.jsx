import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-50 dark:bg-pink-950 text-pink-550 rounded-full mb-6">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white transition-colors">Your wishlist is empty</h2>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400 mb-8 text-sm transition-colors">Start building your dream collection today.</p>
        <Link 
          to="/products" 
          className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-sm"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white transition-colors">My Wishlist</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 transition-colors">A collection of things you've loved.</p>
        </div>
        <div className="flex items-center bg-pink-50 dark:bg-pink-950 px-3 py-1.5 rounded-lg border border-pink-100 dark:border-pink-900 border-dashed transition-colors">
            <span className="text-pink-600 dark:text-pink-400 font-bold text-xs transition-colors">TOTAL WISHLIST: {wishlist.length}</span>
        </div>
      </div>
      
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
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
