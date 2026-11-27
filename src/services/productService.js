
import axios from "axios";

const API_BASE_URL = "https://dummyjson.com";

export const getProducts = async () => {
  const response = await axios.get(`${API_BASE_URL}/products?limit=0`);
  return response.data;
};

export const getCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/products/categories`);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/products/${id}`);
  return response.data;
};

export const getProductsByCategory = async (category) => {
  const response = await axios.get(
    `${API_BASE_URL}/products/category/${encodeURIComponent(category)}`
  );
  return response.data;
};
