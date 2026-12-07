import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { Button, Segment } from "../lib/main";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Segment theme="white">Hey</Segment>
        <Button theme="purple">Hello</Button>
    </StrictMode>,
);
