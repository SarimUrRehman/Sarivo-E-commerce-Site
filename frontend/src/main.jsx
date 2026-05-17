import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
// import App from "./App";
import App, { AppProvider } from "./App";
import { GoogleOAuthProvider } from "@react-oauth/google";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AppProvider>
    <GoogleOAuthProvider clientId="781828453952-qh4k9obfoe8ban3b7vtjk7uk9f59bcln.apps.googleusercontent.com">
      <App/>
    </GoogleOAuthProvider>
    </AppProvider>
    
  </React.StrictMode>
);
