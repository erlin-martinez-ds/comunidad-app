import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import "./styles/global.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import Familias from "./pages/Familias";

import NuevaFamilia from "./pages/NuevaFamilia";

import FamiliaDetalle from "./pages/FamiliaDetalle";

import MainLayout from "./layouts/MainLayout";

import NuevoIntegrante from "./pages/NuevoIntegrante";

import EditarIntegrante from "./pages/EditarIntegrante";

import BusquedaIntegrantes from "./pages/BusquedaIntegrantes";

import DetalleIntegrante from "./pages/DetalleIntegrante";

import Actividades from "./pages/Actividades";

import Asistencias from "./pages/Asistencias";

import Tesoreria from "./pages/Tesoreria";

import Certificados from "./pages/Certificados";

import Reportes from "./pages/Reportes";

import Configuracion from "./pages/Configuracion";

import NuevaActividad from "./pages/NuevaActividad";

import DetalleActividad from "./pages/DetalleActividad";

import EditarActividad from "./pages/EditarActividad";

import AsistenciasActividad from "./pages/AsistenciasActividad";

import DetalleAsistencia from "./pages/DetalleAsistencia";

import NuevoMovimiento from "./pages/NuevoMovimiento";

import EditarMovimiento from "./pages/EditarMovimiento";

import Cuotas from "./pages/Cuotas";

import NuevaCuota from "./pages/NuevaCuota";

import EditarCuota from "./pages/EditarCuota";

import RegistrarPagoCuota from "./pages/RegistrarPagoCuota";

import DetalleCuota from "./pages/DetalleCuota";

window.onerror = function (message, source, lineno, colno, error) {
  console.error("ERROR GLOBAL:");

  console.error(error);

  alert(String(message));

  return false;
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/familias" element={<Familias />} />

          <Route path="/familias/nueva" element={<NuevaFamilia />} />

          <Route path="/familias/:id" element={<FamiliaDetalle />} />

          <Route
            path="/familias/:id/nuevo-integrante"
            element={<NuevoIntegrante />}
          />

          <Route
            path="/integrantes/:id/editar"
            element={<EditarIntegrante />}
          />

          <Route path="/buscar-integrantes" element={<BusquedaIntegrantes />} />

          <Route path="/integrante/:id" element={<DetalleIntegrante />} />
          <Route path="/actividades" element={<Actividades />} />

          <Route path="/asistencias" element={<Asistencias />} />

          <Route path="/tesoreria" element={<Tesoreria />} />

          <Route path="/certificados" element={<Certificados />} />

          <Route path="/reportes" element={<Reportes />} />

          <Route path="/configuracion" element={<Configuracion />} />

          <Route path="/actividades" element={<Actividades />} />

          <Route path="/actividades/nueva" element={<NuevaActividad />} />

          <Route path="/actividades/:id" element={<DetalleActividad />} />

          <Route path="/actividades/:id/editar" element={<EditarActividad />} />

          <Route path="/asistencias/:id" element={<DetalleAsistencia />} />

          <Route path="/tesoreria/nuevo" element={<NuevoMovimiento />} />

          <Route path="/tesoreria/:id/editar" element={<EditarMovimiento />} />

          <Route
            path="/tesoreria/nuevo/:actividadId"
            element={<NuevoMovimiento />}
          />

          <Route path="/cuotas" element={<Cuotas />} />

          <Route path="/cuotas/nueva" element={<NuevaCuota />} />

          <Route path="/cuotas/:id/editar" element={<EditarCuota />} />

          <Route
            path="/tesoreria/cuotas/:id/pago"
            element={<RegistrarPagoCuota />}
          />

          <Route path="/cuotas/:id" element={<DetalleCuota />} />

          <Route
            path="/actividades/:id/asistencias"
            element={<AsistenciasActividad />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
