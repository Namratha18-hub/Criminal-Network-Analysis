export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-accentCyan disabled:cursor-not-allowed disabled:opacity-50'

  const styles = {
    primary: 'bg-accentTeal text-slate-950 hover:bg-teal-300',
    secondary: 'bg-slate-800 text-textPrimary hover:bg-slate-700 border border-borderColor',
    ghost: 'text-textPrimary hover:bg-slate-800/60',
    danger: 'bg-rose-600 text-white hover:bg-rose-500',
  }

  return (
    <button className={`${base} ${styles[variant] || styles.primary} ${className}`} type={type} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
