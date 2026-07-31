import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full mb-6">
          <svg className="w-10 h-10 text-zinc-400 dark:text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white transition-colors">Your cart is empty</h2>
        <p className="mt-2 text-zinc-555 dark:text-zinc-400 mb-8 text-sm transition-colors">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products" 
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-sm"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white mb-8 transition-colors">Shopping Cart ({cart.length})</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-5 bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200/50 dark:border-zinc-800 shadow-xs hover:shadow-sm transition-all">
              <div className="w-24 h-24 shrink-0 bg-zinc-50/50 dark:bg-zinc-950 rounded-xl overflow-hidden border border-zinc-205 dark:border-zinc-800 transition-colors">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div className="grow">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-lg text-zinc-850 dark:text-white transition-colors">{item.title}</h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-zinc-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <p className="text-emerald-600 dark:text-emerald-400 font-bold text-lg mt-1">${item.price}</p>
                
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center bg-zinc-50 dark:bg-zinc-800 rounded-lg p-0.5 border border-zinc-200/40 dark:border-zinc-700 transition-colors">
                    <button 
                      onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                      className="w-7 h-7 rounded hover:bg-white dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400 transition-all flex items-center justify-center font-bold text-sm"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-zinc-800 dark:text-white transition-colors text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded hover:bg-white dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400 transition-all flex items-center justify-center font-bold text-sm"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-450 font-medium transition-colors">Subtotal: <span className="text-zinc-800 dark:text-white font-bold transition-colors">${(item.price * item.quantity).toFixed(2)}</span></span>
                </div>
              </div>
            </div>
          ))}
          <button 
            onClick={clearCart}
            className="text-xs font-semibold text-zinc-450 hover:text-red-500 transition-colors uppercase tracking-wider pl-2"
          >
            Clear Entire Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white p-6 rounded-2xl shadow-xs sticky top-24">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-6">
              <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                <span>Items Subtotal</span>
                <span className="text-zinc-800 dark:text-zinc-200 font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                <span>Shipping Fee</span>
                <span className="text-green-600 dark:text-green-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                <span>Tax Estimate</span>
                <span className="text-zinc-800 dark:text-zinc-200 font-semibold">$0.00</span>
              </div>
            </div>
            <div className="flex justify-between items-end mb-8">
              <span className="text-zinc-800 dark:text-white font-semibold text-base">Grand Total</span>
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">${subtotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="block">
              <button className="w-full bg-emerald-500 p-3.5 px-6 rounded-xl font-bold text-base hover:bg-emerald-600 text-white transition-all active:scale-98 shadow-sm">
                Secure Checkout
              </button>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
