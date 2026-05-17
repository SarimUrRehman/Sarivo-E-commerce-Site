import API from "./apiConfig";

export const createTransaction = async ({ orderId, paymentMethod })=>{
    const response = await API.post(`/transactions/`,{
    orderId,
    paymentMethod
    });
    return response.data
}

export const getAllTransaction = async(status , paymentMethod , startDate, endDate, sort)=>{
    const response = await API.get(`/transactions`,{
        params:{status , paymentMethod , startDate, endDate, sort}
    });
    return response.data
}

export const getTransactionById = async(id)=>{
    const response = await API.get(`/transactions/${id}`);
    return response.data
}

export const transactionByBuyer = async(buyerId)=>{
    const response = await API.get(`/transactions/buyer/${buyerId}`);
    return response.data
}

export const transactionBySeller = async () => {
  const response = await API.get(`/transactions/seller`);
  return response.data;
};


export const updateTransaction = async(id , updateData)=>{
    const response = await API.put(`/transactions/${id}` , updateData);
    return response.data
}

export const deleteTransaction = async(id)=>{
    const response = await API.delete(`transactions/${id}`);
    return response.data
}