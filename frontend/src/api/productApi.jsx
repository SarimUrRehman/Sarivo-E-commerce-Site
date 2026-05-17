import API from "./apiConfig";


export const createProduct = async (data) => {
  const response = await API.post("/products/", data);
  return response.data;
};

export const viewProduct = async (categoryId, sellerId, brandId, minPrice, maxPrice, sort, search, page, limit) => {
  const response = await API.get("/products", {
    params: { categoryId, sellerId, brandId, minPrice, maxPrice, sort, search, page, limit },
  });
  return response.data;
};


export const getProductById = async (id)=>{
    const response = await API.get(`/products/${id}`)
    return response.data;
}

export const updateProduct = async(id , data)=>{
    const response = await API.put(`/products/${id}` , data)
    return response.data
}

export const deleteProduct = async(id)=>{
    const response = await API.delete(`/products/${id}`)
    return response.data
}

export const getProductBySeller = async ()=>{
  
    const response = await API.get(`/products/getProductBySeller`);
    return response.data
}


export const getProductsByCategories = async(categoryIds, filters = {}) => {
  return API.get("products/by-categories", {
    params: {
      categoryIds: categoryIds.join(","), 
      ...filters
    }
  }).then(res => res.data);
};


export const getProductsBySubcategory = async (subId) => {
  const response = await API.get(`/products/by-subcategory/${subId}`);
  return response.data;
};


export const giveProductRating = async (productId, rating) => {
  const response = await API.post(`/products/${productId}/rate`, {
    rating
  });

  return response.data;
};



