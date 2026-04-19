import ProductCard from "./ProductCard";

const ProductGrid = ({ products }) => {
  return (
    <div className="grid gap-10 
      grid-cols-1 
      sm:grid-cols-2 
      lg:grid-cols-3
      xl:grid-cols-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};


export default ProductGrid;