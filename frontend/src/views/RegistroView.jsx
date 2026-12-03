import { Link } from 'react-router'
import './Formularios.css'
import './InicioView.css'

function RegistroView() {
  return (
    <main className="formulario-pagina">
      <form className="formulario" onSubmit={(e) => e.preventDefault()}>
        <h1>Crear cuenta</h1>

        <label>
          Correo
          <input type="email" name="correo" autoComplete="email" required />
        </label>

        <label>
          Contraseña
          <input type="password" name="password" autoComplete="new-password" required />
        </label>

        <label>
          Confirmar contraseña
          <input type="password" name="confirmacion" autoComplete="new-password" required />
        </label>

        <button type="submit" className="boton boton-principal">Registrarse</button>

        <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
        <p><Link to="/">Volver</Link></p>
      </form>
    </main>
  )
}

export default RegistroView