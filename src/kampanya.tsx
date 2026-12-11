import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import KampanyaPage from "./components/KampanyaPage";
import "./fonts";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KampanyaPage />
  </StrictMode>,
);
