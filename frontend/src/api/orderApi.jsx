import API from "./apiConfig";

// -------------------- CREATE ORDER --------------------
export const createOrder = async (orderData) => {
  const response = await API.post("/orders", orderData);
  return response.data;
};

// -------------------- GET ALL ORDERS --------------------
export const getAllOrders = async () => {
  const response = await API.get("/orders/");
  return response.data;
};

// -------------------- GET ORDER BY ID --------------------
export const getOrderById = async (orderId) => {
  const response = await API.get(`/orders/${orderId}`);
  return response.data;
};

export const getOrdersByBuyer = async () => {
  const response = await API.get(`/orders/buyer`); 
  return response.data;
};




export const getOrdersBySeller = async () => {
  const sellerId = localStorage.getItem("sellerId");
  const response = await API.get(`/orders/seller/${sellerId}`);
  return response.data;
};





// -------------------- UPDATE ORDER STATUS --------------------
export const updateOrderStatus = async (id, status) => {
  const response = await API.put(`/orders/${id}/status`, { status });
  return response.data;
};

// -------------------- UPDATE PAYMENT STATUS --------------------
export const updatePaymentStatus = async (id, paymentStatus, transactionId) => {
  const response = await API.put(`/orders/${id}/payment`, {
    paymentStatus,
    transactionId,
  });
  return response.data;
};
