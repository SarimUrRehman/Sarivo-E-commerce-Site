import API from "./apiConfig";

// Seller
export const createStore = async (data) => {
  const response = await API.post('/store', data);
  return response.data;
};

export const getStore = async () => {
  const response = await API.get('/store');
  return response.data;
};

// Admin
export const updateStoreStatus = async (id, status) => {
  const response = await API.put(`/store/${id}/status`, { status });
  return response.data;
};



export const getAllStores = async (status = "", sortOrder = "desc") => {
  const response = await API.get(`/store/admin?status=${status}&sort=${sortOrder}`);
  return response.data;
};


