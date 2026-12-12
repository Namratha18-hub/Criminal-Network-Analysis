import { Link, NavLink } from 'react-router-dom'
import { ChevronLeft, LogOut, Network } from 'lucide-react'
import Button from '../common/Button.jsx'

export default function Sidebar({ role, links = [], collapsed, setCollapsed, onLogout }) {
  return (
    <aside className={`${collapsed ? 'w-20' : 'w-64'} hidden shrink-0 border-r border-borderColor bg-bgSecondary p-4 transition-all lg:block`}>
      <div className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-textPrimary">
          <Network size={20} className="text-accentCyan" />
          {!collapsed ? <span className="font-semibold">NetraGraph</span> : null}
        </Link>
        <button className="text-textSecondary hover:text-textPrimary" onClick={() => setCollapsed((v) => !v)}>
          <ChevronLeft size={16} className={collapsed ? 'rotate-180' : ''} />
        </button>
      </div>
      {!collapsed ? <p className="mt-3 text-xs text-textSecondary">{role}</p> : null}
      <nav className="mt-6 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.disabled ? '#' : link.to}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                link.disabled
                  ? 'cursor-not-allowed text-slate-500'
                  : isActive
                    ? 'bg-accentTeal/20 text-accentCyan'
                    : 'text-textSecondary hover:bg-slate-800/60 hover:text-textPrimary'
              }`
            }
          >
            <link.icon size={16} />
            {!collapsed ? link.label : null}
          </NavLink>
        ))}
      </nav>
      <div className="mt-8">
        <Button className="w-full" variant="secondary" onClick={onLogout}>
          <LogOut size={14} className="mr-2" />
          {!collapsed ? 'Logout' : ''}
        </Button>
      </div>
    </aside>
  )
}
