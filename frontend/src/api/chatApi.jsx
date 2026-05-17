import API from "./apiConfig";




export const sendMessage = async (message) => {
  const response = await API.post("/chat", { message });
  return response.data;
};