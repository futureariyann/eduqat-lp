import React from "react";
import { createRoot } from "react-dom/client";
import { HubPage } from "../components/HubPage";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<HubPage />);
}
