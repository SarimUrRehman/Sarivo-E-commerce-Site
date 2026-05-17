import API from "./apiConfig";

// Create brand
export const createBrand = async (data) => {
  const response = await API.post("/brands/", data); // ✅ matches POST /
  return response.data;
};

// Get all brands
export const getAllBrand = async (status, search, sort) => {
  const response = await API.get("/brands", { // ✅ matches GET /
    params: { status, search, sort },
  });
  return response.data;
};

// Get brand by ID
export const getBrandById = async (id) => {
  const response = await API.get(`/brands/${id}`);
  return response.data;
};

// Update brand
export const updateBrand = async (id, data) => {
  const response = await API.put(`/brands/${id}`, data);
  return response.data;
};

// Update status
export const updateStatus = async (id, status) => {
  const response = await API.put(`/brands/${id}/status`, { status });
  return response.data;
};

// Delete brand
export const deleteBrand = async (id) => {
  const response = await API.delete(`/brands/${id}`);
  return response.data;
};

// Products by brand
export const ProdByBrand = async (brandId) => {
  const response = await API.get(`/brands/${brandId}/products`);
  return response.data;
};
