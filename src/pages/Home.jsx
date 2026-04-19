import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";

const Home = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-r from-zinc-900 via-zinc-900/80 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-60"
            alt="Hero Background"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-3xl">

            <h1 className="text-7xl sm:text-8xl font-black text-white leading-[1.05] tracking-tight mb-8">
                From Daily Essentials to<br/>
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-emerald-500">
                  Digital Dreams.
                </span>
            </h1>
            <p className="text-zinc-400 text-xl font-medium mb-12 leading-relaxed max-w-xl">
                Galaxy Retail: Your global destination for premium electronics, home essentials, and lifestyle collections.</p>
            <div className="flex flex-wrap gap-6">
                <Link 
                    to="/products" 
                    className="bg-white text-zinc-900 px-10 py-5 rounded-3xl font-black text-lg hover:bg-emerald-500 hover:text-white transition-all shadow-2xl shadow-emerald-500/20 active:scale-95"
                >
                    Explore
                </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div>
            <h2 className="text-5xl font-black text-zinc-900 dark:text-white tracking-tight mb-4 transition-colors">Featured <span className="text-emerald-500">Items</span></h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg transition-colors">Our most popular products of the week, handpicked for you.</p>
          </div>
          <Link to="/products" className="text-emerald-500 font-black text-sm uppercase tracking-widest border-b-2 border-emerald-500 pb-2 hover:text-emerald-600 hover:border-emerald-600 transition-all">
            See All Catalog
          </Link>
        </div>

        {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1,2,3,4].map(i => (
                    <ProductSkeleton key={i} />
                ))}
            </div>
        ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 mb-20">
         <div className="bg-stone-50 dark:bg-zinc-900 rounded-[64px] p-16 grid grid-cols-1 md:grid-cols-3 gap-16 border border-stone-100 dark:border-zinc-800 transition-colors">
            <div className="text-center space-y-4">
                <h3 className="text-4xl font-black text-zinc-900 dark:text-white transition-colors">100%</h3>
                <p className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest text-xs transition-colors">Original Products</p>
            </div>
            <div className="text-center space-y-4 border-stone-200 dark:border-zinc-800 md:border-x px-8 transition-colors">
                <h3 className="text-4xl font-black text-zinc-900 dark:text-white transition-colors">4.9★</h3>
                <p className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest text-xs transition-colors">Customer Reviews</p>
            </div>
            <div className="text-center space-y-4">
                <h3 className="text-4xl font-black text-zinc-900 dark:text-white transition-colors">24/7</h3>
                <p className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest text-xs transition-colors\">Expert Support</p>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
