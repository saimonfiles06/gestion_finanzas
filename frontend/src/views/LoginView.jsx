import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { login } from '../api/AuthApi.js'
import './Formularios.css'
import './InicioView.css'

function LoginView() {
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const navigate = useNavigate()

  async function enviar(e) {
    e.preventDefault()
    const datos = new FormData(e.currentTarget)
    setError('')
    setEnviando(true)
    try {
      const { token } = await login(datos.get('correo'), datos.get('password'))
      localStorage.setItem('token', token)
      navigate('/panel')
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="formulario-pagina">
      <form className="formulario" onSubmit={enviar}>
        <h1>Iniciar sesión</h1>

        {error && <p role="alert">{error}</p>}

        <label>
          Correo
          <input type="email" name="correo" autoComplete="email" required />
        </label>

        <label>
          Contraseña
          <input type="password" name="password" autoComplete="current-password" required />
        </label>

        <button type="submit" className="boton boton-principal" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>

        <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
        <p><Link to="/">Volver</Link></p>
      </form>
    </main>
  )
}

export default LoginView