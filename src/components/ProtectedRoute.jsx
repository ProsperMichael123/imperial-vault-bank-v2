import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth()

  if (!currentUser) {
    console.warn("[ProtectedRoute] No authenticated user — redirecting to /login")
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute