import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* The basename ensures routes work under the /giu-website/ subfolder */}
    <BrowserRouter basename="/giu-website">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);