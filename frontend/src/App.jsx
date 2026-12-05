import { Navigate, Route, Routes } from 'react-router'
import InicioView from './views/InicioView.jsx'
import LoginView from './views/LoginView.jsx'
import RegistroView from './views/RegistroView.jsx'
import PanelView from './views/PanelView.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<InicioView />} />
      <Route path="/login" element={<LoginView />} />
      <Route path="/registro" element={<RegistroView />} />
      <Route path="/panel" element={<PanelView />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App