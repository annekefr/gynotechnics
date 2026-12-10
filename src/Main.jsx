import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// App handles the site pages.
let root = createRoot(document.getElementById("app"));

root.render(<App />);