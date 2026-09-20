import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import Home from "./Home.tsx";
import Projects from "./Projects.tsx";
import Contact from "./Contact.tsx";

import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import Magara from "./projects/Magara.tsx";
import Tripie from "./projects/Tripie.tsx";
import Estrange from "./projects/Estrange.tsx";
import Peerkada from "./projects/Peerkada.tsx";
import ToLearn from "./projects/ToLearn.tsx";
import Clavel from "./projects/Clavel.tsx";
import Lynq from "./projects/Lynq.tsx";

import ScrollHandler from "./ScrollHandler.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollHandler offset={150} />
      <Routes>
        <Route index element={<Home />}></Route>
        <Route path="/projects" element={<Projects />}>
          <Route index element={<Navigate to="magara" replace />}></Route>
          <Route path="magara" element={<Magara />}></Route>
          <Route path="tripie" element={<Tripie />}></Route>
          <Route path="clavel" element={<Clavel />}></Route>
          <Route path="estrange" element={<Estrange />}></Route>
          <Route path="lynq" element={<Lynq />}></Route>
          <Route path="peerkada" element={<Peerkada />}></Route>
          <Route path="tolearn" element={<ToLearn />}></Route>
        </Route>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
