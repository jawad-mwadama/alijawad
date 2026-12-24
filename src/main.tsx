import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="min-h-screen bg-digital-blue-950/95 font-bold tracking-wide text-digital-blue-100">
      <App />
    </div>
  </StrictMode>,
);
