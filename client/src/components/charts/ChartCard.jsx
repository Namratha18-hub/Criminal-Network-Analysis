export default function ChartCard({ title, children }) {
  return (
    <section className="rounded-xl border border-borderColor bg-card/90 p-4">
      <h3 className="mb-4 text-sm font-medium text-textSecondary">{title}</h3>
      <div className="h-72">{children}</div>
    </section>
  )
}
