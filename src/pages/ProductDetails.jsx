/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../hooks/useCart";

const ProductDetails = () => {
  const { id } = useParams();
  const { cart, addToCart, addToWishlist, wishlist, buyNow } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [goToCartState, setGoToCartState] = useState(0);
  const navigate = useNavigate();

  const handleBuyNow = () => {
    buyNow(product);
    navigate("/checkout");
  };



  const isInCart = cart.some(item => String(item.id) === String(id));
  const isWishlisted = wishlist.some(item => String(item.id) === String(id));

  const handleGoToCartClick = () => {
    if (goToCartState === 0) {
      setGoToCartState(1);
    } else {
      navigate("/cart");
    }
  };

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);
    setGoToCartState(0);

    getProductById(id)
      .then(res => {
        if (isMounted) {
          setProduct(res.data);
          setActiveImage(res.data.images[0] || res.data.thumbnail);
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          console.error("API Error:", err);
          setError("Product not found or system error.");
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (!isInCart) {
      setGoToCartState(0);
    }
  }, [isInCart]);


  if (loading) return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-[6px] border-emerald-50 dark:border-emerald-900/20 rounded-full"></div>
        <div className="absolute inset-0 border-[6px] border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );

  if (error) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h2 className="text-4xl font-black text-zinc-900 dark:text-white mb-4 transition-colors">{error}</h2>
      <Link to="/products" className="text-emerald-500 font-bold hover:underline">Back to products</Link>
    </div>
  );

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <Link to="/products" className="inline-flex items-center text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 font-bold mb-12 transition-all group">
         <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
         </svg>
         BACK TO CATALOG
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Gallery Section */}
        <div className="space-y-6">
          <div className="bg-stone-50 dark:bg-zinc-900 rounded-[48px] overflow-hidden aspect-square flex items-center justify-center border border-stone-100 dark:border-zinc-800 shadow-inner group transition-colors">
            <img 
                src={activeImage} 
                alt={product.title} 
                className="w-full h-full object-contain p-10 transform scale-90 group-hover:scale-100 transition-transform duration-700" 
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {product.images?.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(img)}
                className={`w-24 h-24 rounded-3xl border-2 transition-all shrink-0 bg-stone-50 dark:bg-zinc-900 p-2 ${
                  activeImage === img ? 'border-emerald-500 scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100 dark:border-zinc-800'
                }`}
              >
                <img src={img} className="w-full h-full object-contain" alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="space-y-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
                <span className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 dark:text-emerald-400 px-4 py-2 rounded-2xl text-xs font-black tracking-widest uppercase transition-colors">{product.brand || product.category}</span>
                <div className="flex items-center text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full text-xs font-bold transition-colors">
                    <span className="mr-1">★</span>
                    {product.rating} / 5.0
                </div>
            </div>
            <h1 className="text-6xl font-black text-zinc-900 dark:text-white leading-[1.1] mb-6 transition-colors">{product.title}</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg leading-relaxed font-medium transition-colors">{product.description}</p>
          </div>

          <div className="border-y border-stone-100 dark:border-zinc-800 py-8 flex flex-wrap items-end justify-between gap-6 transition-colors">
            <div>
              <span className="text-zinc-400 dark:text-zinc-500 text-sm font-bold uppercase tracking-widest block mb-2 transition-colors">Price</span>
              <span className="text-5xl font-black text-zinc-900 dark:text-white leading-none transition-colors">${product.price}</span>
            </div>
            <div className="flex flex-col items-end gap-3">
                {product.stock < 10 && (
                  <span className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse shadow-lg shadow-orange-500/20">
                    Low Stock! Only {product.stock} left
                  </span>
                )}
                <span className="text-green-500 font-bold bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-xl text-sm border border-green-100 dark:border-green-800 transition-colors">
                    IN STOCK: {product.stock} UNITS
                </span>
            </div>
          </div>

          <div className="flex gap-6 pt-6 flex-wrap">
            {!isInCart ? (
              <button
                onClick={() => addToCart(product)}
                className="grow bg-stone-100 dark:bg-zinc-900 text-zinc-900 dark:text-white rounded-3xl font-black text-xl py-6 hover:bg-stone-200 dark:hover:bg-zinc-800 transition-all active:scale-95 border border-stone-200 dark:border-zinc-800"
              >
                Add to Cart
              </button>
            ) : (
              <button
                onClick={handleGoToCartClick}
                className="grow bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-white rounded-3xl font-black text-xl py-6 transition-all active:scale-95 border border-emerald-600"
              >
                {goToCartState === 0 ? "In Your Cart" : "Go to Cart!"}
              </button>
            )}
            
            <button
                onClick={handleBuyNow}
                className="grow bg-emerald-500 text-white rounded-3xl font-black text-xl py-6 hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-500/30 active:scale-95 flex items-center justify-center gap-3"
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Buy It Now
            </button>

            <button
              onClick={() => addToWishlist(product)}
              className={`w-20 rounded-3xl transition-all border flex items-center justify-center hover:scale-105 active:scale-90 ${
                isWishlisted ? 'bg-pink-500 border-pink-500 text-white' : 'border-stone-200 text-zinc-400 hover:border-pink-500 hover:text-pink-500'
              }`}
              title="Add to wishlist"
            >
              <svg className="w-8 h-8" fill={isWishlisted ? "currentColor" : "none" } viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          
          <div className="bg-white dark:bg-zinc-900/40 rounded-[40px] px-10 py-10 flex flex-wrap gap-12 items-center justify-between border border-stone-100 dark:border-zinc-800/60 shadow-2xl shadow-stone-200/40 dark:shadow-none mt-16 transition-all duration-500">
            <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center transition-colors">
                    <svg className="w-7 h-7 text-emerald-500 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>
                <div>
                   <h4 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest transition-colors">1 Year Warranty</h4>
                   <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold uppercase mt-1">Full Coverage</p>
                </div>
            </div>
            <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center transition-colors">
                    <svg className="w-7 h-7 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <div>
                   <h4 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest transition-colors">Fast Delivery</h4>
                   <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold uppercase mt-1">Global Shipping</p>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-32 pt-20 border-t border-stone-100 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
                <h2 className="text-5xl font-black text-zinc-900 dark:text-white tracking-tight mb-4 transition-colors">Customer <span className="text-emerald-500">Feedback</span></h2>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg leading-relaxed transition-colors">Real experiences from our global community of buyers. We value transparency and honest feedback.</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-stone-100 dark:border-zinc-800 px-8 py-6 rounded-4xl text-center shadow-sm">
                <span className="text-4xl font-black text-zinc-900 dark:text-white block">{product.rating}</span>
                <span className="text-xs font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Average Rating</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.reviews?.map((review, idx) => (
                <div key={idx} className="bg-stone-50 dark:bg-zinc-900/50 p-10 rounded-[40px] border border-stone-100 dark:border-zinc-800 transition-all hover:border-emerald-500/30 group">
                    <div className="flex justify-between items-start mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-500 dark:text-emerald-400 font-black text-xl">
                                {review.reviewerName.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-black text-zinc-900 dark:text-white transition-colors">{review.reviewerName}</h4>
                                <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-widest">{new Date(review.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="flex items-center text-amber-500 font-black text-sm">
                            <span className="mr-1">★</span>
                            {review.rating}
                        </div>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-300 font-medium leading-relaxed italic transition-colors">
                        "{review.comment}"
                    </p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

