import React from "react";
import { createRoot } from "react-dom/client";
import { SolutionPage } from "../components/SolutionPage";
import { audiences } from "../data/audiences";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<SolutionPage audience={audiences.enterprise} />);
}
