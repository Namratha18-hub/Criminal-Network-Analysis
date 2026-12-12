export default function StatCard({ title, value, icon: Icon, hint }) {
  return (
    <div className="rounded-xl border border-borderColor bg-card/90 p-4 shadow-glass">
      <div className="flex items-start justify-between">
        <p className="text-sm text-textSecondary">{title}</p>
        {Icon ? <Icon size={18} className="text-accentCyan" /> : null}
      </div>
      <h3 className="mt-3 text-3xl font-semibold text-textPrimary">{value}</h3>
      {hint ? <p className="mt-1 text-xs text-textSecondary">{hint}</p> : null}
    </div>
  )
}
