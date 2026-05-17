import API from "./apiConfig";

// Add item to cart
export const addToCart = async (payload) => {
  const response = await API.post('/cart', payload);
  return response.data;
};


// Get all items in cart
export const getCart = async () => {
  const response = await API.get('/cart/');
  return response.data;
};

// Update cart item quantity
export const updateCart = async (cartId , productId, newQuantity) => {
  const response = await API.put(`/cart/${cartId}/item/${productId}`, { newQuantity });
  return response.data;
};

export const savePromoToCart = async ({ cartId, promoCode, discountAmount, finalPrice }) => {
  const response = await API.put(`/cart/promoToCart`, { cartId, promoCode, discountAmount, finalPrice });
  return response.data;
};






export const deleteCartItem = async (cartId, productId) => {
  const response = await API.delete(`/cart/${cartId}/item/${productId}`);
  return response.data;
};


export const clearCart = async (cartId) => {
  const response = await API.put(`/cart/${cartId}/clear`);
  return response.data;
};
