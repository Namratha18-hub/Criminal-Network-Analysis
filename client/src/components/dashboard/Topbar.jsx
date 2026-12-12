import { Bell, LogOut } from 'lucide-react'
import Button from '../common/Button.jsx'

export default function Topbar({ title, breadcrumb, user, onLogout }) {
  return (
    <header className="mb-6 flex flex-col gap-3 rounded-xl border border-borderColor bg-card/80 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-wide text-textSecondary">{breadcrumb}</p>
        <h1 className="text-2xl font-semibold text-textPrimary">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-borderColor p-2 text-textSecondary hover:text-textPrimary">
          <Bell size={16} />
        </button>
        <div className="rounded-lg border border-borderColor px-3 py-2 text-right">
          <p className="text-sm text-textPrimary">{user?.fullName || user?.username || 'User'}</p>
          <p className="text-xs text-accentCyan">{user?.role}</p>
        </div>
        <Button variant="ghost" onClick={onLogout}>
          <LogOut size={14} className="mr-1" /> Logout
        </Button>
      </div>
    </header>
  )
}
