import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-stone-100 rounded-full mb-6">
          <svg className="w-12 h-12 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white transition-colors">Your cart is empty</h2>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400 mb-10 transition-colors">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products" 
          className="bg-emerald-500 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-200"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-white mb-10 transition-colors">Shopping Cart ({cart.length})</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-6 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-stone-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all">
              <div className="w-32 h-32 shrink-0 bg-stone-50 dark:bg-zinc-800 rounded-2xl overflow-hidden border border-stone-100 dark:border-zinc-800 transition-colors">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div className="grow">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-xl text-zinc-800 dark:text-white transition-colors">{item.title}</h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <p className="text-emerald-500 font-black text-xl mt-2">${item.price}</p>
                
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center bg-stone-100 dark:bg-zinc-800 rounded-xl p-1 transition-colors">
                    <button 
                      onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                      className="w-8 h-8 rounded-lg hover:bg-white dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400 transition-all flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-bold text-zinc-800 dark:text-white transition-colors">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg hover:bg-white dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400 transition-all flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm text-zinc-400 dark:text-zinc-500 font-medium transition-colors">Subtotal: <span className="text-zinc-800 dark:text-white font-bold transition-colors">${(item.price * item.quantity).toFixed(2)}</span></span>
                </div>
              </div>
            </div>
          ))}
          <button 
            onClick={clearCart}
            className="text-sm font-bold text-zinc-400 hover:text-red-600 transition-colors uppercase tracking-widest pl-2"
          >
            Clear Entire Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 text-white p-8 rounded-[40px] shadow-2xl sticky top-24 transform hover:scale-[1.02] transition-transform\">
            <h3 className="text-2xl font-bold mb-8">Order Summary</h3>
            <div className="space-y-4 mb-8 border-b border-white/10 pb-8">
              <div className="flex justify-between text-white/60">
                <span>Items Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Shipping Fee</span>
                <span className="text-green-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Tax Estimate</span>
                <span>$0.00</span>
              </div>
            </div>
            <div className="flex justify-between items-end mb-10">
              <span className="text-white font-medium text-lg">Grand Total</span>
              <span className="text-3xl font-black text-emerald-400">${subtotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="block">
              <button className="w-full bg-emerald-500 p-5 rounded-2xl font-black text-lg hover:bg-emerald-600 transition-colors shadow-2xl shadow-emerald-500/20 active:scale-95">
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
