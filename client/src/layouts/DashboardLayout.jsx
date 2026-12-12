import { useMemo, useState } from 'react'
import { Activity, FolderKanban, Network, UploadCloud, UserCog } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { ROLES } from '../utils/constants.js'
import Sidebar from '../components/dashboard/Sidebar.jsx'
import Topbar from '../components/dashboard/Topbar.jsx'

const roleLinks = {
  [ROLES.INVESTIGATOR]: [
    { to: '/investigator', label: 'Dashboard', icon: Activity },
    { to: '/investigator/network-analysis', label: 'Network Analysis', icon: Network, disabled: true },
  ],
  [ROLES.ALLOCATOR]: [
    { to: '/allocator', label: 'Dashboard', icon: UploadCloud },
  ],
  [ROLES.SUPERVISOR]: [
    { to: '/supervisor', label: 'Dashboard', icon: FolderKanban },
    { to: '/supervisor/audit', label: 'Audit Logs', icon: UserCog },
  ],
}

export default function DashboardLayout({ title, breadcrumb, children }) {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()

  const links = useMemo(() => roleLinks[user?.role] || [], [user?.role])

  return (
    <div className="flex min-h-screen bg-bgPrimary">
      <Sidebar role={user?.role} links={links} collapsed={collapsed} setCollapsed={setCollapsed} onLogout={logout} />
      <div className="flex-1 p-4 md:p-6">
        <Topbar title={title} breadcrumb={breadcrumb} user={user} onLogout={logout} />
        <main className="space-y-6">{children}</main>
      </div>
    </div>
  )
}
