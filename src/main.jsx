
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from './app.jsx'
import "./index.css";
import AppProviders from "./context/AppProviders.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  
    <BrowserRouter>
      <AppProviders>
        <App />
      </AppProviders>
    </BrowserRouter>

);
