import { useState } from "react";
import { NavLink } from "react-router";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import logoClaro from "/logo_claro.png";
import logoOscuro from "/logo_oscuro.png";
import "./Sidebar.css";

const GRUPOS = [
  {
    nombre: "General",
    opciones: [
      { ruta: "/panel/resumen", texto: "Resumen", icono: "bi-grid-1x2" },
      { ruta: "/panel/ingresos-gastos", texto: "Ingresos y gastos", icono: "bi-arrow-left-right" },
      { ruta: "/panel/registro", texto: "Registro", icono: "bi-journal-text" },
    ],
  },
  {
    nombre: "Planificación",
    opciones: [
      { ruta: "/panel/objetivos", texto: "Objetivos", icono: "bi-bullseye" },
      { ruta: "/panel/presupuestos", texto: "Presupuestos", icono: "bi-wallet2" },
    ],
  },
  {
    nombre: "Configuración",
    opciones: [
      { ruta: "/panel/categorias", texto: "Categorías", icono: "bi-tags" },
      { ruta: "/panel/bancos", texto: "Bancos", icono: "bi-bank" },
      { ruta: "/panel/cuenta", texto: "Cuenta", icono: "bi-person-circle" },
    ],
  },
];

function Sidebar({ onCerrarSesion, onCambiarPlegada }) {
  const [plegada, setPlegada] = useState(false);

  function alternar() {
    const nueva = !plegada;
    setPlegada(nueva);
    onCambiarPlegada?.(nueva);
  }

  return (
    <aside className={`sidebar${plegada ? " sidebar-plegada" : ""}`} id="sidebar">
      <div className="sidebar-logo">
        <picture>
          <source srcSet={logoClaro} media="(prefers-color-scheme: dark)" />
          <img src={logoOscuro} alt="Gestión Finanzas" />
        </picture>
      </div>

      <nav className="sidebar-nav" aria-label="Navegación principal">
        {GRUPOS.map((grupo) => (
          <div className="sidebar-grupo" key={grupo.nombre}>
            <p className="sidebar-grupo-nombre">{grupo.nombre}</p>
            {grupo.opciones.map((o) => (
              <NavLink
                key={o.ruta}
                to={o.ruta}
                title={o.texto}
                aria-label={o.texto}
                className={({ isActive }) => `nav-item${isActive ? " activo" : ""}`}
              >
                <i className={`bi ${o.icono}`} aria-hidden="true" />
                <span className="nav-texto">{o.texto}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-pie">
        <button
          type="button"
          className="nav-item"
          onClick={alternar}
          aria-expanded={!plegada}
          aria-controls="sidebar"
          title={plegada ? "Mostrar menú" : "Ocultar menú"}
          aria-label={plegada ? "Mostrar menú" : "Ocultar menú"}
        >
          <i
            className={`bi ${plegada ? "bi-layout-sidebar-inset" : "bi-layout-sidebar-inset-reverse"}`}
            aria-hidden="true"
          />
          <span className="nav-texto">{plegada ? "Mostrar menú" : "Ocultar menú"}</span>
        </button>
        <button
          type="button"
          className="nav-item nav-item-salir"
          onClick={onCerrarSesion}
          title="Cerrar sesión"
          aria-label="Cerrar sesión"
        >
          <i className="bi bi-box-arrow-right" aria-hidden="true" />
          <span className="nav-texto">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;