import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { logout, perfil } from "../api/AuthApi.js";
import Sidebar from "./Sidebar.jsx";
import "./PanelLayout.css";

// Estructura común del panel: barra lateral fija + contenido de la sección activa
function PanelLayout() {
  const [plegada, setPlegada] = useState(false);
  const [sesionValida, setSesionValida] = useState(false);
  const navigate = useNavigate();

  // Solo se muestra el panel si hay un token válido
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    perfil(token)
      .then(() => setSesionValida(true))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  async function cerrarSesion() {
    const token = localStorage.getItem("token");
    try {
      if (token) await logout(token);
    } catch {
      // Si el servidor falla, se cierra la sesión en local igualmente
    }
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  }

  if (!sesionValida) return null;

  return (
    <div className={`panel${plegada ? " panel-plegado" : ""}`}>
      <Sidebar onCerrarSesion={cerrarSesion} onCambiarPlegada={setPlegada} />
      <main className="panel-contenido">
        <Outlet />
      </main>
    </div>
  );
}

export default PanelLayout;