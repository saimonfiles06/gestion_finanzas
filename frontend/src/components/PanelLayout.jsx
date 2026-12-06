import { useState } from "react";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar.jsx";
import "./PanelLayout.css";

// Estructura común del panel: barra lateral fija + contenido de la sección activa
function PanelLayout({ onCerrarSesion }) {
  const [plegada, setPlegada] = useState(false);

  return (
    <div className={`panel${plegada ? " panel-plegado" : ""}`}>
      <Sidebar onCerrarSesion={onCerrarSesion} onCambiarPlegada={setPlegada} />
      <main className="panel-contenido">
        <Outlet />
      </main>
    </div>
  );
}

export default PanelLayout;