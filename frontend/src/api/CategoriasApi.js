import { enviar } from "./AuthApi.js";

const token = () => localStorage.getItem("token");

/** Lista las categorías del usuario: [{ id, nombre, tipo }] */
export function listarCategorias() {
  return enviar("categorias", { token: token() });
}

/** Crea una categoría y devuelve la creada */
export function crearCategoria({ nombre, tipo }) {
  return enviar("categorias", { metodo: "POST", cuerpo: { nombre, tipo }, token: token() });
}

/** Modifica nombre y/o tipo de una categoría */
export function modificarCategoria(id, { nombre, tipo }) {
  return enviar(`categorias/${id}`, { metodo: "PUT", cuerpo: { nombre, tipo }, token: token() });
}

/** Elimina una categoría (el servidor lo rechaza si tiene registros) */
export function eliminarCategoria(id) {
  return enviar(`categorias/${id}`, { metodo: "DELETE", token: token() });
}