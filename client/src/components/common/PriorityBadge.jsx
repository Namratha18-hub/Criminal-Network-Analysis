const priorityStyles = {
  LOW: 'bg-sky-500/20 text-sky-300',
  MEDIUM: 'bg-amber-500/20 text-amber-300',
  HIGH: 'bg-orange-500/20 text-orange-300',
  CRITICAL: 'bg-rose-500/20 text-rose-300',
}

export default function PriorityBadge({ priority }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[priority] || 'bg-slate-700 text-slate-200'}`}>
      {priority || 'N/A'}
    </span>
  )
}
