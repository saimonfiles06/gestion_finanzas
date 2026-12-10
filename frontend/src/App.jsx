import { Navigate, Route, Routes } from 'react-router'
import InicioView from './views/InicioView.jsx'
import LoginView from './views/LoginView.jsx'
import CategoriasView from './views/CategoriasView.jsx'
import PanelLayout from './components/PanelLayout.jsx'
import RegistroView from './views/RegistroView.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<InicioView />} />
      <Route path="/login" element={<LoginView />} />
      <Route path="/registro" element={<RegistroView />} />
      <Route path="/panel" element={<PanelLayout />}>
        <Route index element={<Navigate to="resumen" replace />} />
        <Route path="categorias" element={<CategoriasView />} />
        <Route path=":seccion" element={<h1>Sección en construcción</h1>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App