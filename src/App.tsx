import { Navigate, Route, Routes } from 'react-router-dom'
import PortfolioPage from './PortfolioPage'
import Login from './admin/Login'
import Dashboard from './admin/Dashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
