import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { registro } from '../api/AuthApi.js'
import './Formularios.css'
import './InicioView.css'

function RegistroView() {
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const navigate = useNavigate()

  async function enviar(e) {
    e.preventDefault()
    const datos = new FormData(e.currentTarget)
    const password = datos.get('password')
    const confirmarPassword = datos.get('confirmacion')

    setError('')
    if (password !== confirmarPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setEnviando(true)
    try {
      const { token } = await registro({
        correo: datos.get('correo'),
        password,
        confirmarPassword,
      })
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
        <h1>Crear cuenta</h1>

        {error && <p role="alert">{error}</p>}

        <label>
          Correo
          <input type="email" name="correo" autoComplete="email" maxLength={50} required />
        </label>

        <label>
          Contraseña
          <input type="password" name="password" autoComplete="new-password" minLength={8} required />
        </label>

        <label>
          Confirmar contraseña
          <input type="password" name="confirmacion" autoComplete="new-password" required />
        </label>

        <button type="submit" className="boton boton-principal" disabled={enviando}>
          {enviando ? 'Registrando…' : 'Registrarse'}
        </button>

        <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
        <p><Link to="/">Volver</Link></p>
      </form>
    </main>
  )
}

export default RegistroView