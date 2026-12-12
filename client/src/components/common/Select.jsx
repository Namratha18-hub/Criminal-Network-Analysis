export default function Select({ label, id, options = [], error, className = '', ...props }) {
  return (
    <label className="space-y-2 text-sm text-textSecondary" htmlFor={id}>
      <span className="block">{label}</span>
      <select
        id={id}
        className={`w-full rounded-lg border border-borderColor bg-slate-900/70 px-3 py-2 text-textPrimary focus:border-accentCyan focus:outline-none ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? <span className="text-xs text-rose-400">{error}</span> : null}
    </label>
  )
}
