import API from "./apiConfig";


export const createHomepage = async(banners , featuredProducts , featuredCategories , featuredSellers , newArrivals , trendingNow)=>{
    const response = await API.post(`/homepage/`,{
        banners , featuredProducts , featuredCategories , featuredSellers , newArrivals , trendingNow
    });
    return response.data
}

export const getHomepage = async()=>{
    const response = await API.get(`/homepage/`);
    return response.data
}
export const getHomepageById = async (id) => {
  if (!id) throw new Error("Homepage ID is required");
  const response = await API.get(`/homepage/${id}`);
  return response.data;
};

export const updateHomepage = async (id, updateData) => {
  const response = await API.put(`/homepage/${id}`, updateData); 
  return response.data;
};


export const deleteHomepage = async(id)=>{
    const response = await API.delete(`/homepage/${id}`);
    return response.data
}