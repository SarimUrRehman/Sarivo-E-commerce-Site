import API from "./apiConfig";


export const toggleFavorite = async (productId) => {
  const response = await API.post(`/favorites/toggle`, { productId });
  return response.data; 
};


export const checkFavorite = async (productId) => {
  const response = await API.get(`/favorites/check/${productId}`);
  return response.data; 
};


export const getUserFavorites = async () => {
  const response = await API.get(`/favorites/user`);
  return response.data.favorites;
};

export const removeFavorite = async (favoriteId) => {
  const response = await API.delete(`/favorites/${favoriteId}`);
  return response.data;
};