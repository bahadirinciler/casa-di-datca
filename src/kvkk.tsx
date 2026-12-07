import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import KvkkPage from "./components/KvkkPage";
import "./fonts";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KvkkPage />
  </StrictMode>,
);
