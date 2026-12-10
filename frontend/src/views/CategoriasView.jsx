import { useEffect, useState } from "react";
import {
  crearCategoria,
  eliminarCategoria,
  listarCategorias,
  modificarCategoria,
} from "../api/CategoriasApi.js";
import "./CategoriasView.css";

const TIPOS = [
  { tipo: "ingreso", titulo: "Ingresos", descripcion: "Fuentes de dinero que recibes", icono: "bi-arrow-down-left" },
  { tipo: "gasto", titulo: "Gastos", descripcion: "En qué gastas tu dinero", icono: "bi-arrow-up-right" },
];

const FORMULARIO_VACIO = { nombre: "", tipo: "gasto" };

function CategoriasView() {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState(null); // { tipo: "exito" | "error", texto }
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    listarCategorias()
      .then(setCategorias)
      .catch((err) => setMensaje({ tipo: "error", texto: err.message }))
      .finally(() => setCargando(false));
  }, []);

  function cancelarEdicion() {
    setEditandoId(null);
    setFormulario(FORMULARIO_VACIO);
  }

  function empezarEdicion(categoria) {
    setEditandoId(categoria.id);
    setFormulario({ nombre: categoria.nombre, tipo: categoria.tipo });
    setMensaje(null);
  }

  async function guardar(e) {
    e.preventDefault()
    setEnviando(true);
    setMensaje(null);
    try {
      if (editandoId) {
        const modificada = await modificarCategoria(editandoId, formulario);
        setCategorias((lista) => lista.map((c) => (c.id === editandoId ? modificada : c)));
        setMensaje({ tipo: "exito", texto: "Categoría modificada correctamente." });
      } else {
        const creada = await crearCategoria(formulario);
        setCategorias((lista) => [...lista, creada]);
        setMensaje({ tipo: "exito", texto: "Categoría creada correctamente." });
      }
      cancelarEdicion();
    } catch (err) {
      setMensaje({ tipo: "error", texto: err.message });
    } finally {
      setEnviando(false);
    }
  }

  async function borrar(categoria) {
    if (!window.confirm(`¿Seguro que quieres eliminar la categoría "${categoria.nombre}"?`)) return;
    setMensaje(null);
    try {
      await eliminarCategoria(categoria.id);
      setCategorias((lista) => lista.filter((c) => c.id !== categoria.id));
      if (editandoId === categoria.id) cancelarEdicion();
      setMensaje({ tipo: "exito", texto: "Categoría eliminada correctamente." });
    } catch (err) {
      setMensaje({ tipo: "error", texto: err.message });
    }
  }

  return (
    <div className="categorias">
      <header>
        <h1>Categorías</h1>
        <p>Organiza tus ingresos y gastos personales.</p>
      </header>

      {mensaje && (
        <p className={`categorias-mensaje categorias-mensaje-${mensaje.tipo}`} role={mensaje.tipo === "error" ? "alert" : "status"}>
          {mensaje.texto}
        </p>
      )}

      <div className="categorias-grid">
        {TIPOS.map(({ tipo, titulo, descripcion, icono }) => {
          const lista = categorias.filter((c) => c.tipo === tipo);
          return (
            <section className="categorias-tarjeta" key={tipo}>
              <div className="categorias-tarjeta-cabecera">
                <i className={`bi ${icono}`} aria-hidden="true" />
                <div>
                  <h2>{titulo}</h2>
                  <p>{descripcion}</p>
                </div>
                <span className="categorias-total">{lista.length}</span>
              </div>

              {cargando ? (
                <p className="categorias-vacio">Cargando…</p>
              ) : lista.length === 0 ? (
                <p className="categorias-vacio">Aún no tienes categorías de {titulo.toLowerCase()}.</p>
              ) : (
                <ul className="categorias-lista">
                  {lista.map((c) => (
                    <li key={c.id}>
                      <span>{c.nombre}</span>
                      <button type="button" onClick={() => empezarEdicion(c)} title="Editar" aria-label={`Editar ${c.nombre}`}>
                        <i className="bi bi-pencil-square" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => borrar(c)} title="Eliminar" aria-label={`Eliminar ${c.nombre}`}>
                        <i className="bi bi-trash3" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}

        <section className="categorias-tarjeta">
          <h2>{editandoId ? "Editar categoría" : "Nueva categoría"}</h2>
          <form className="categorias-formulario" onSubmit={guardar}>
            <label>
              Nombre
              <input
                value={formulario.nombre}
                onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
                maxLength={100}
                required
              />
            </label>
            <label>
              Tipo de categoría
              <select
                value={formulario.tipo}
                onChange={(e) => setFormulario({ ...formulario, tipo: e.target.value })}
              >
                <option value="gasto">Gasto</option>
                <option value="ingreso">Ingreso</option>
              </select>
            </label>
            <div className="categorias-formulario-botones">
              <button type="submit" className="boton boton-principal" disabled={enviando}>
                {editandoId ? "Guardar cambios" : "Crear categoría"}
              </button>
              {editandoId && (
                <button type="button" className="boton" onClick={cancelarEdicion}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

export default CategoriasView;