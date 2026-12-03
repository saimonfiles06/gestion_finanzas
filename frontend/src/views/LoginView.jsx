import { Link } from 'react-router'
import './Formularios.css'
import './InicioView.css'

function LoginView() {
  return (
    <main className="formulario-pagina">
      <form className="formulario" onSubmit={(e) => e.preventDefault()}>
        <h1>Iniciar sesión</h1>

        <label>
          Correo
          <input type="email" name="correo" autoComplete="email" required />
        </label>

        <label>
          Contraseña
          <input type="password" name="password" autoComplete="current-password" required />
        </label>

        <button type="submit" className="boton boton-principal">Entrar</button>

        <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
        <p><Link to="/">Volver</Link></p>
      </form>
    </main>
  )
}

export default LoginView