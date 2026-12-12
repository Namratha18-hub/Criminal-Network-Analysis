import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/LandingPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import UnauthorizedPage from '../pages/UnauthorizedPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import InvestigatorDashboard from '../pages/investigator/InvestigatorDashboard.jsx'
import AllocatorDashboard from '../pages/allocator/AllocatorDashboard.jsx'
import SupervisorDashboard from '../pages/supervisor/SupervisorDashboard.jsx'
import AuditLogs from '../pages/supervisor/AuditLogs.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import RoleRedirect from './RoleRedirect.jsx'
import { ROLES } from '../utils/constants.js'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route
        path="/investigator"
        element={
          <ProtectedRoute allowedRoles={[ROLES.INVESTIGATOR]}>
            <InvestigatorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/allocator"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ALLOCATOR]}>
            <AllocatorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/supervisor"
        element={
          <ProtectedRoute allowedRoles={[ROLES.SUPERVISOR]}>
            <SupervisorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/supervisor/audit"
        element={
          <ProtectedRoute allowedRoles={[ROLES.SUPERVISOR]}>
            <AuditLogs />
          </ProtectedRoute>
        }
      />

      <Route path="/dashboard" element={<RoleRedirect />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/investigator/network-analysis" element={<Navigate to="/investigator" replace />} />
    </Routes>
  )
}
