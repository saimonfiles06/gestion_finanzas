import { Link } from "react-router";
import "./InicioView.css";
import logo from '/logo.png'

function InicioView() {
  return (
    <main className="inicio">
      <h1>Gestión Finanzas</h1>
      <img src={logo} alt="Logo de Gestión Finanzas" width="160" />
      <div className="inicio-botones">
        <Link to="/login" className="boton boton-principal">
          Iniciar sesión
        </Link>
        <Link to="/registro" className="boton">
          Registrarse
        </Link>
      </div>
    </main>
  );
}

export default InicioView;
