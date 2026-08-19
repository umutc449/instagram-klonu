import React from "react";
import ReactDOM from "react-dom/client";
import { TemaSaglayici } from "./context/TemaContext";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TemaSaglayici>
      <App />
    </TemaSaglayici>
  </React.StrictMode>
);
