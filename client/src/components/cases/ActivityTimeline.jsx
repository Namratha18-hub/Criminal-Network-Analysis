export default function ActivityTimeline({ items = [] }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id || index} className="relative pl-6">
          <span className="absolute left-0 top-1 h-3 w-3 rounded-full bg-accentCyan" />
          <div className="rounded-lg border border-borderColor bg-card/80 p-3">
            <p className="text-sm text-textPrimary">{item.text || item.action}</p>
            <p className="mt-1 text-xs text-textSecondary">{item.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
