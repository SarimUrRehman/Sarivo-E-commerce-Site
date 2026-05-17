import React from "react";
import axios from "axios";
import API from "./apiConfig";


// authApi.jsx
export const SignUp = async (data) => {
  const response = await API.post("auth/signup", data);
  return response.data;
};


export const SignIn = async (email , password)=>{
    const response = await API.post ('auth/signin' , {email , password});
    
    if(response.data.token){
        localStorage.setItem('token' , response.data.token)
    }

    return response.data;
}

export const forgotPassword = async (email) => {
  const response = await API.post("auth/forgot-password", { email });
  return response.data;
};

export const resetPassword = async (token, newPassword) => {
  const response = await API.post(`auth/reset-password/${token}`, {
    newPassword,
  });
  return response.data;
};

export const GoogleSignIn = (token) =>
  API.post("auth/google-signin", { token });

