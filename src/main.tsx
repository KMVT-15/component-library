import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../lib/main.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <h1>Hey</h1>
    </StrictMode>,
);
