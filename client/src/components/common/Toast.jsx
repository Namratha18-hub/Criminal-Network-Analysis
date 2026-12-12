import { X } from 'lucide-react'

export default function Toast({ item, onRemove }) {
  const tone = {
    success: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200',
    error: 'border-rose-500/40 bg-rose-500/15 text-rose-200',
    info: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-100',
  }

  return (
    <div className={`pointer-events-auto flex w-80 items-start justify-between gap-3 rounded-lg border p-3 shadow-glass ${tone[item.type] || tone.info}`}>
      <p className="text-sm">{item.message}</p>
      <button className="text-current/80 hover:text-current" onClick={() => onRemove(item.id)}>
        <X size={14} />
      </button>
    </div>
  )
}
