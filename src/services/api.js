import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

export const getProducts = (limit = 30, skip = 0, category = "", search = "", sortBy = "", order = "") => {
  const params = { limit, skip };
  if (sortBy) params.sortBy = sortBy;
  if (order) params.order = order;

  if (category && category !== "all") {
    return API.get(`/products/category/${category}`, { params });
  }
  if (search) {
    return API.get("/products/search", { params: { q: search, ...params } });
  }
  return API.get("/products", { params });
};

export const getProductById = (id) => API.get(`/products/${id}`);
export const getCategories = () => API.get("/products/categories");