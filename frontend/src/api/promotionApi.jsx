import API from "./apiConfig";


export const createPromotion = async (
  title,
  code,
  discountType,
  discountValue,
  validFrom,
  validTo,
  appliesTo,
  targetId,
  appliesToRef
) => {
  const response = await API.post(`/promotions/create-promotion`, {
    title,
    code,
    discountType,
    discountValue,
    validFrom,
    validTo,
    appliesTo,
    targetId,
    appliesToRef,
  });
  return response.data;
};


export const getAllPromotion = async(status , appliesTo)=>{
   const response = await API.get(`/promotions/getAllPromotion`,{
    params:{status , appliesTo}
   })
   return response.data
}

export const getPromotionById = async(id)=>{
    const response = await API.get(`/promotions/getPromotionById/${id}`);
    return response.data
}

export const updatePromotion = async(id , updateData)=>{
    const response = await API.put(`/promotions/updatePromotion/${id}` , updateData);
    return response.data
}

export const deletePromotion = async(id)=>{
    const response = await API.delete(`/promotions/deletePromotion/${id}`);
    return response.data
}

export const applyPromotion = async (cartItem, promoCode) => {
  const response = await API.post(
    `/promotions/applyPromotion`,
    { cartItem, promoCode }
  );
  return response.data;
};


export const activePromotion = async()=>{
    const response = await API.get(`/promotions/`);
    return response.data
}