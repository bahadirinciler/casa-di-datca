import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import KvkkPage from "./components/KvkkPage";
import { gizlilik } from "./legal/gizlilik";
import "./fonts";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KvkkPage doc={gizlilik} eyebrow="Gizlilik" />
  </StrictMode>,
);
