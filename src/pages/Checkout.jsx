import { useForm } from "react-hook-form";
import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Checkout = () => {
  const { cart, clearCart, directPurchaseProduct, setDirectPurchaseProduct } = useCart();
  const navigate = useNavigate();
  const checkoutItems = directPurchaseProduct ? [{ ...directPurchaseProduct, quantity: 1 }] : cart;
  const subtotal = checkoutItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Order Data:", data);
    toast.success("Order placed successfully! Thank you for shopping.");
    if (directPurchaseProduct) {
      setDirectPurchaseProduct(null);
    } else {
      clearCart();
    }
    navigate("/");
  };
  if (checkoutItems.length === 0 && !directPurchaseProduct && cart.length === 0) {
    navigate("/products");
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-5xl font-black text-zinc-900 dark:text-white mb-12 tracking-tight transition-colors">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Form Section */}
        <div className="bg-white dark:bg-zinc-900 p-10 rounded-[48px] border border-stone-100 dark:border-zinc-800 shadow-xl shadow-stone-200/50 dark:shadow-none transition-colors">
          <h2 className="text-2xl font-bold mb-8 text-zinc-800 dark:text-white transition-colors">Shipping Information</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-zinc-400 uppercase tracking-widest pl-2">Full Name</label>
              <input
                {...register("fullName", { required: "Name is required" })}
                className={`w-full bg-stone-50 border ${errors.fullName ? 'border-red-400' : 'border-stone-100'} rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium placeholder:text-zinc-500 placeholder:opacity-100`}
                placeholder="John Doe"
              />
              {errors.fullName && <p className="text-red-500 text-xs font-bold pl-2">{errors.fullName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-zinc-400 uppercase tracking-widest pl-2">Email Address</label>
              <input
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                className={`w-full bg-stone-50 border ${errors.email ? 'border-red-400' : 'border-stone-100'} rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium placeholder:text-zinc-500 placeholder:opacity-100`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs font-bold pl-2">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-zinc-400 uppercase tracking-widest pl-2">Shipping Address</label>
              <input
                {...register("address", { required: "Address is required" })}
                className={`w-full bg-stone-50 border ${errors.address ? 'border-red-400' : 'border-stone-100'} rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium placeholder:text-zinc-500 placeholder:opacity-100`}
                placeholder="123 Galaxy St"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-black text-zinc-400 uppercase tracking-widest pl-2">City</label>
                <input
                  {...register("city", { required: "City is required" })}
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium placeholder:text-zinc-500 placeholder:opacity-100"
                  placeholder="New York"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-zinc-400 uppercase tracking-widest pl-2">Postal Code</label>
                <input
                  {...register("postalCode", { required: "Required" })}
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium placeholder:text-zinc-500 placeholder:opacity-100"
                  placeholder="10001"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 text-white rounded-3xl font-black text-xl py-6 hover:bg-emerald-600 transition-all shadow-2xl shadow-emerald-500/20 active:scale-95 mt-10"
            >
              Confirm Order
            </button>
          </form>
        </div>

        {/* Summary Details */}
        <div className="space-y-8">
          <div className="bg-zinc-900 rounded-[48px] p-10 text-white shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[80px] -mr-10 -mt-10 group-hover:w-64 group-hover:h-64 transition-all duration-700"></div>
            <h3 className="text-2xl font-bold mb-8 relative z-10">Order Summary</h3>
            <div className="max-h-100 overflow-y-auto pr-4 scrollbar-hide space-y-6 mb-8 border-b border-white/10 pb-8 relative z-10">
              {checkoutItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-white/5 p-4 rounded-3xl border border-white/5">

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-2xl overflow-hidden shrink-0">
                      <img src={item.thumbnail} className="w-full h-full object-contain" alt="" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm line-clamp-1">{item.title}</h4>
                      <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-black text-emerald-400">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 relative z-10">
              <div className="flex justify-between text-white/50 text-sm font-bold uppercase tracking-widest">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/50 text-sm font-bold uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-green-400">FREE</span>
              </div>
              <div className="flex justify-between items-end pt-4 border-t border-white/10">
                <span className="text-lg font-bold">Total Amount</span>
                <span className="text-4xl font-black text-emerald-400">${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="p-8 border-2 border-dashed border-stone-200 dark:border-zinc-800 rounded-[40px] flex items-center gap-6 transition-colors">
             <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center shrink-0 text-emerald-500 dark:text-emerald-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
             </div>
             <div>
                <h4 className="font-black text-zinc-800 dark:text-white uppercase tracking-tighter transition-colors">Secure Payment</h4>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
