import { useCart } from "../hooks/useCart";
import { Link, useNavigate } from "react-router-dom";

const ProductCard = ({ product, mode = "catalog" }) => {
  const { addToCart, addToWishlist, wishlist, buyNow, cart } = useCart();
  const isWishlisted = wishlist.some(item => String(item.id) === String(product.id));
  const isInCart = cart.some(item => String(item.id) === String(product.id));
  const navigate = useNavigate();

  const handleMoveToCart = () => {
    if (mode === "wishlist") {
      buyNow(product);
      navigate("/checkout");
    } else if (!isInCart) {
      addToCart(product);
    }
  };



  const getCategoryStyles = (category) => {
    const styles = {
      groceries: "bg-green-50 text-green-600",
      electronics: "bg-blue-50 text-blue-600",
      furniture: "bg-amber-50 text-amber-600",
      beauty: "bg-pink-50 text-pink-600",
      fragrances: "bg-rose-50 text-rose-600",
      default: "bg-emerald-50 text-emerald-500"
    };
    return styles[category] || styles.default;
  };

  return (
    <div className="group bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 relative">
      
      {/* Wishlist Button */}
      <button 
        onClick={() => addToWishlist(product)}
        className={`absolute top-4 right-4 z-10 p-2.5 rounded-xl transition-all duration-205 ${
          isWishlisted ? 'bg-pink-500 text-white scale-105 shadow-md' : 'bg-white/90 dark:bg-zinc-800/90 backdrop-blur text-zinc-400 hover:text-pink-500 shadow-xs'
        }`}
      >
        <svg className="w-4.5 h-4.5" fill={isWishlisted ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      {/* Product Image Link */}
      <Link to={`/products/${product.id}`} className="relative block aspect-4/5 bg-zinc-50/50 dark:bg-white/5 overflow-hidden">
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </Link>

      {/* Product Details */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
            <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${getCategoryStyles(product.category)}`}>{product.category}</span>
            <div className="flex items-center text-xs font-semibold text-amber-500">
                <span className="mr-1">★</span>
                {product.rating}
            </div>
        </div>
        
        <Link to={`/products/${product.id}`} className="block">
            <h2 className="font-semibold text-lg text-zinc-800 dark:text-zinc-100 line-clamp-1 mb-1.5 group-hover:text-emerald-500 transition-colors">
            {product.title}
            </h2>
        </Link>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs line-clamp-2 mb-4 h-8.5 leading-normal font-normal">
            {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-5">
          <p className="text-lg font-bold text-zinc-900 dark:text-white">
            ${product.price}
          </p>
          <button
            onClick={handleMoveToCart}
            disabled={mode === "catalog" && isInCart}
            title={mode === "wishlist" ? "Buy Now" : isInCart ? "Already in Cart" : "Add to Cart"}
            className={`w-10 h-10 rounded-xl transition-all duration-200 flex items-center justify-center shadow-md ${
              mode === "catalog" && isInCart
                ? "bg-green-600 text-white cursor-not-allowed opacity-75"
                : "bg-emerald-500 hover:bg-zinc-900 dark:hover:bg-zinc-800 text-white hover:scale-105 active:scale-95 shadow-emerald-500/10"
            }`}

          >
            {mode === "wishlist" ? (
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
            ) : isInCart ? (
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
            ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};


export default ProductCard;

