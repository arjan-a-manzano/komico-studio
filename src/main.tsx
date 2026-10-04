import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import Home from "./Home.tsx";

import { BrowserRouter, Routes, Route } from "react-router";

import ScrollHandler from "./ScrollHandler.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollHandler offset={200} />
      <Routes>
        <Route index element={<Home />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
