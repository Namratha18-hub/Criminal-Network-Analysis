export default function Input({ label, id, error, className = '', ...props }) {
  return (
    <label className="space-y-2 text-sm text-textSecondary" htmlFor={id}>
      <span className="block">{label}</span>
      <input
        id={id}
        className={`w-full rounded-lg border border-borderColor bg-slate-900/70 px-3 py-2 text-textPrimary placeholder:text-slate-500 focus:border-accentCyan focus:outline-none ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-rose-400">{error}</span> : null}
    </label>
  )
}
