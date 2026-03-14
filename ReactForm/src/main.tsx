import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AddUserForm from "./components/AddUserForm.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AddUserForm></AddUserForm>
  </StrictMode>,
);
