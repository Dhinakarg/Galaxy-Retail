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
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white mb-8 tracking-tight transition-colors">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form Section */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800 shadow-xs transition-colors">
          <h2 className="text-xl font-bold mb-6 text-zinc-800 dark:text-zinc-100 transition-colors">Shipping Information</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider pl-1">Full Name</label>
              <input
                {...register("fullName", { required: "Name is required" })}
                className={`w-full bg-zinc-50 dark:bg-zinc-950 border ${errors.fullName ? 'border-red-400' : 'border-zinc-200 dark:border-zinc-800'} rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-sm font-medium transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500`}
                placeholder="John Doe"
              />
              {errors.fullName && <p className="text-red-500 text-xs font-bold pl-1">{errors.fullName.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider pl-1">Email Address</label>
              <input
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                className={`w-full bg-zinc-50 dark:bg-zinc-950 border ${errors.email ? 'border-red-400' : 'border-zinc-200 dark:border-zinc-800'} rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-sm font-medium transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs font-bold pl-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider pl-1">Shipping Address</label>
              <input
                {...register("address", { required: "Address is required" })}
                className={`w-full bg-zinc-50 dark:bg-zinc-950 border ${errors.address ? 'border-red-400' : 'border-zinc-200 dark:border-zinc-800'} rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-sm font-medium transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500`}
                placeholder="123 Galaxy St"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider pl-1">City</label>
                <input
                  {...register("city", { required: "City is required" })}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-sm font-medium transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                  placeholder="New York"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider pl-1">Postal Code</label>
                <input
                  {...register("postalCode", { required: "Required" })}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-sm font-medium transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                  placeholder="10001"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-base py-3.5 transition-all active:scale-98 mt-6 shadow-sm"
            >
              Confirm Order
            </button>
          </form>
        </div>

        {/* Summary Details */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs relative overflow-hidden group">
            <h3 className="text-lg font-bold mb-6 text-zinc-850 dark:text-white">Order Summary</h3>
            <div className="max-h-80 overflow-y-auto pr-2 scrollbar-hide space-y-4 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-6">
              {checkoutItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-150 dark:border-zinc-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg overflow-hidden shrink-0 border border-zinc-205">
                      <img src={item.thumbnail} className="w-full h-full object-contain" alt="" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-zinc-800 dark:text-zinc-100 line-clamp-1">{item.title}</h4>
                      <p className="text-zinc-400 dark:text-zinc-500 text-[10px] font-bold uppercase tracking-wider">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-sm text-emerald-600 dark:text-emerald-400">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                <span>Subtotal</span>
                <span className="text-zinc-850 dark:text-zinc-100 font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                <span>Shipping</span>
                <span className="text-green-600 dark:text-green-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between items-end pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <span className="text-sm font-bold text-zinc-800 dark:text-white">Total Amount</span>
                <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="p-5 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center gap-4 transition-colors">
             <div className="w-11 h-11 bg-emerald-50 dark:bg-emerald-950 rounded-xl flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-405">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
             </div>
             <div>
                <h4 className="font-bold text-sm text-zinc-700 dark:text-zinc-300 uppercase tracking-wider transition-colors">Secure Payment Processing</h4>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
