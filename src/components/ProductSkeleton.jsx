const ProductSkeleton = () => {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-stone-100 dark:border-zinc-800 rounded-[48px] overflow-hidden shadow-sm animate-pulse">
      <div className="aspect-4/5 bg-stone-100 dark:bg-zinc-800/50"></div>
      <div className="p-8 space-y-5">
        <div className="flex justify-between items-start">
          <div className="h-6 w-20 bg-stone-100 dark:bg-zinc-800/50 rounded-xl"></div>
          <div className="h-6 w-12 bg-stone-100 dark:bg-zinc-800/50 rounded-xl"></div>
        </div>
        <div className="h-8 w-3/4 bg-stone-100 dark:bg-zinc-800/50 rounded-2xl"></div>
        <div className="space-y-2">
            <div className="h-4 w-full bg-stone-100 dark:bg-zinc-800/50 rounded-lg"></div>
            <div className="h-4 w-2/3 bg-stone-100 dark:bg-zinc-800/50 rounded-lg"></div>
        </div>
        <div className="flex justify-between items-center pt-4">
          <div className="h-10 w-24 bg-stone-100 dark:bg-zinc-800/50 rounded-2xl"></div>
          <div className="h-14 w-14 bg-stone-100 dark:bg-zinc-800/50 rounded-[20px]"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
