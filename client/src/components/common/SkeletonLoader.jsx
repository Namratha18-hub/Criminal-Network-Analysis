export default function SkeletonLoader({ className = 'h-20' }) {
  return <div className={`animate-pulse rounded-lg bg-slate-800/80 ${className}`} />
}
