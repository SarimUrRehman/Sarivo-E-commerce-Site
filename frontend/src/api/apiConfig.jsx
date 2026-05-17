import React from "react";
import axios from "axios";


const API = axios.create({
    baseURL: "http://localhost:3000/api"
});

API.interceptors.request.use((config) => {
  const storedUser = localStorage.getItem("user");
  const token = storedUser ? JSON.parse(storedUser).token : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export default API;
