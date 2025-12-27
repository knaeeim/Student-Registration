import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import StudentContextProvider from "./context/studentContextProvider.jsx";
import { RouterProvider } from "react-router";
import { router } from "./Router/Router.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <StudentContextProvider>
            <RouterProvider router={router}></RouterProvider>
        </StudentContextProvider>
    </StrictMode>
);
