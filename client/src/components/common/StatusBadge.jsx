const statusStyles = {
  UNASSIGNED: 'bg-slate-700/70 text-slate-200',
  ASSIGNED: 'bg-blue-600/20 text-blue-300',
  IN_PROGRESS: 'bg-amber-500/20 text-amber-300',
  UNDER_REVIEW: 'bg-cyan-500/20 text-cyan-300',
  COMPLETED: 'bg-emerald-500/20 text-emerald-300',
  CLOSED: 'bg-emerald-500/20 text-emerald-300',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status] || 'bg-slate-700 text-slate-200'}`}>
      {status?.replace('_', ' ') || 'N/A'}
    </span>
  )
}
