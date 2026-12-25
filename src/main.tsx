import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import Home from "./Home.tsx";
import ProjectsPage from "./ProjectsPage.tsx";
import GuidePage from "./guides/GuidePage.tsx";

import { BrowserRouter, Routes, Route } from "react-router";

import ScrollHandler from "./ScrollHandler.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollHandler offset={90} />
      <Routes>
        <Route index element={<Home />}></Route>
        <Route path="projects/:slug?" element={<ProjectsPage />}></Route>
        <Route path="guides/:slug" element={<GuidePage />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
