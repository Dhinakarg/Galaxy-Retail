/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts, getCategories } from "../services/api";
import { useDebounce } from "../hooks/useDebounce";
import ProductGrid from "../components/ProductGrid";
import ProductSkeleton from "../components/ProductSkeleton";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState(["all"]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [sortBy, setSortBy] = useState("none");
  const [priceRange, setPriceRange] = useState("all");
  const [skip, setSkip] = useState(0);

  const selectedCategory = searchParams.get("category") || "all";
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    const fromUrl = searchParams.get("search") || "";
    if (fromUrl !== searchTerm) {
      setSearchTerm(fromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const currentParam = params.get("search") || "";
    if (debouncedSearch !== currentParam) {
      if (debouncedSearch) {
        params.set("search", debouncedSearch);
      } else {
        params.delete("search");
      }
      setSearchParams(params, { replace: true });
    }
  }, [debouncedSearch]);


  const limit = 20;

  useEffect(() => {
    getCategories()
      .then(res => {
        const cats = res.data.map(c => typeof c === 'string' ? c : c.slug);
        setCategories(["all", ...cats]);
      })
      .catch(err => console.error("Error loading categories:", err));
  }, []);


  const fetchProducts = useCallback((isInitial = false) => {
    const currentSkip = isInitial ? 0 : skip;
    setLoading(true);

    let apiSort = "";
    let apiOrder = "";
    if (sortBy === "price-low") { apiSort = "price"; apiOrder = "asc"; }
    else if (sortBy === "price-high") { apiSort = "price"; apiOrder = "desc"; }
    else if (sortBy === "rating") { apiSort = "rating"; apiOrder = "desc"; }

    getProducts(limit, currentSkip, selectedCategory, debouncedSearch, apiSort, apiOrder)
      .then(res => {
        const fetched = res.data.products;
        if (isInitial) {
          setProducts(fetched);
        } else {
          setProducts(prev => [...prev, ...fetched]);
        }
        setTotal(res.data.total);
        setHasMore(res.data.skip + fetched.length < res.data.total);
      })
      .catch(err => {
        console.error("API Error:", err);
      })
      .finally(() => setLoading(false));
  }, [debouncedSearch, selectedCategory, sortBy, skip]);

  useEffect(() => {
    setSkip(0);
    setProducts([]);
    fetchProducts(true);
  }, [debouncedSearch, selectedCategory, sortBy]);

  useEffect(() => {
    if (skip > 0) {
      fetchProducts(false);
    }
  }, [skip]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setSkip(prev => prev + limit);
    }
  };

  const filteredProducts = products.filter(p => {
    if (priceRange === "0-50") return p.price <= 50;
    if (priceRange === "50-100") return p.price > 50 && p.price <= 100;
    if (priceRange === "100+") return p.price > 100;
    return true;
  });

  const handleCategoryChange = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    params.delete("search");
    setSearchTerm("");
    setSearchParams(params);
  };



  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      <div className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-2 transition-colors">
                Our <span className="text-emerald-500">Collection</span>
            </h1>
          </div>
          <div className="w-full lg:w-80">
            <div className="relative group">
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={searchTerm}
                    onChange={(e) => {
                        const newVal = e.target.value;
                        setSearchTerm(newVal);
                        if (newVal && selectedCategory !== "all") {
                            const params = new URLSearchParams(searchParams);
                            params.delete("category");
                            params.set("search", newVal);
                            setSearchParams(params, { replace: true });
                        }
                    }}
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-semibold text-sm text-zinc-850 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 shadow-xs"
                />
                <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-650 group-focus-within:text-emerald-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap border ${
              selectedCategory === cat 
                ? "bg-zinc-900 dark:bg-emerald-500 text-white border-zinc-900 dark:border-emerald-500 shadow-sm" 
                : "bg-white dark:bg-zinc-900 text-zinc-400 dark:text-zinc-500 border-zinc-200 dark:border-zinc-800 hover:border-emerald-500 hover:text-emerald-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-2xl p-3 mb-10 shadow-xs flex flex-wrap items-center gap-4 transition-colors">
        <div className="flex flex-col gap-0.5 px-3">
            <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider pl-1">Price Range</span>
            <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="bg-transparent border-none outline-none font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer text-xs">
                <option value="all">Any Price</option>
                <option value="0-50">$0 - $50</option>
                <option value="50-100">$50 - $100</option>
                <option value="100+">$100+</option>
            </select>
        </div>

        <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block"></div>

        <div className="flex flex-col gap-0.5 px-3">
            <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider pl-1">Sort By</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-transparent border-none outline-none font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer text-xs">
                <option value="none">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
            </select>
        </div>

        <div className="ml-auto flex items-center gap-2 px-3 text-xs font-bold text-zinc-400">
            <span>Total Results:</span>
            <span className="text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full font-bold">{total}</span>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <>
            <ProductGrid products={filteredProducts} />
            {hasMore && (
                <div className="mt-16 text-center">
                    <button
                        onClick={handleLoadMore}
                        disabled={loading}
                        className="bg-emerald-500 hover:bg-zinc-900 dark:hover:bg-zinc-800 text-white px-12 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.02] active:scale-98 disabled:opacity-50"
                    >
                        {loading ? "Discovering..." : "Discover More Products"}
                    </button>
                    <p className="mt-4 text-zinc-450 dark:text-zinc-500 font-semibold uppercase tracking-wider text-[10px]">
                        Showing {products.length} of {total} products
                    </p>
                </div>
            )}
        </>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1,2,3,4,5,6,7,8].map(i => (
                <ProductSkeleton key={i} />
            ))}
        </div>
      ) : (
        <div className="py-20 text-center">
            <h3 className="text-2xl font-bold text-zinc-800 dark:text-zinc-200 mb-2 tracking-tight">Search Result Empty</h3>
            <p className="text-zinc-400 dark:text-zinc-500 font-medium text-sm">Clear search term to browse all products.</p>
        </div>
      )}

    </div>
  );
};

export default Products;


