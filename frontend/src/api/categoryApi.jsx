import API from "./apiConfig";
export const createCategory = async (categoryData) => {
  const response = await API.post("/categories/", categoryData)
  return response.data
}




// View category by ID
export const viewByCategory = async (id) => {
  const response = await API.get(`categories/${id}`);
  return response.data;
};

// View all categories with filters
export const viewAllCategories = async (status, search, sort ,  categoryType) => {
  const response = await API.get("/categories/", {
    params: { status, search, sort ,  categoryType },
  });
  return response.data;
};

// View main categories
export const viewMainCategories = async () => {
  const response = await API.get("categories/main");
  return response.data;
};

// View sub categories
export const viewSubCategories = async () => {
  const response = await API.get("categories/sub");
  return response.data;
};

// Get Sub category by Parent
export const viewSubcategoriesByParent = async (id) => {
  const response = await API.get(`/categories/${id}/subcategories`);
  return response.data;
};

// Update category
export const updateCategory = async (id, data) => {
  const response = await API.put(`categories/${id}`, data);
  return response.data;
};

// Update only category status
export const updateCategoryStatus = async (id, status) => {
  const response = await API.put(`categories/${id}`, { status });
  return response.data;
};

// Delete category
export const deleteCategory = async (id) => {
  const response = await API.delete(`categories/${id}`);
  return response.data;
};


