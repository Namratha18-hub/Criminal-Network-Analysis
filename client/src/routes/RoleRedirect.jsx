import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { ROLE_ROUTE_MAP } from '../utils/constants.js'

export default function RoleRedirect() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Navigate to={ROLE_ROUTE_MAP[user.role] || '/unauthorized'} replace />
}
