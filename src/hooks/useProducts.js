import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then(res => {
        console.log("Fetched Products Data:", res.data);
        setProducts(res.data.products);
      })
      .catch(err => {
        console.error("API Error details:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
};
