import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bgPrimary px-4">
      <div className="w-full max-w-md rounded-xl border border-borderColor bg-card/95 p-8 text-center">
        <h1 className="text-3xl font-semibold text-textPrimary">404</h1>
        <p className="mt-2 text-sm text-textSecondary">The requested page was not found.</p>
        <Link className="mt-6 inline-block text-sm text-accentCyan hover:underline" to="/">
          Return to home
        </Link>
      </div>
    </div>
  )
}
