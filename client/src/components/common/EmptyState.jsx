export default function EmptyState({ title = 'No data found', description = 'Try adjusting filters or come back later.' }) {
  return (
    <div className="rounded-xl border border-dashed border-borderColor bg-slate-900/40 p-8 text-center">
      <h3 className="text-lg font-semibold text-textPrimary">{title}</h3>
      <p className="mt-2 text-sm text-textSecondary">{description}</p>
    </div>
  )
}
