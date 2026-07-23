import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AdminRoute({ children }) {
  const { currentUser, isAdmin } = useAuth()

  if (!currentUser) {
    console.warn("[AdminRoute] Not logged in — redirecting to /login")
    return <Navigate to="/login" replace />
  }

  if (!isAdmin) {
    console.warn("[AdminRoute] Logged in but not an admin — redirecting to /dashboard")
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default AdminRoute