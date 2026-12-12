import { ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bgPrimary px-4">
      <div className="w-full max-w-md rounded-xl border border-borderColor bg-card/95 p-8 text-center">
        <ShieldAlert className="mx-auto text-amber-300" size={42} />
        <h1 className="mt-4 text-2xl font-semibold text-textPrimary">Unauthorized Access</h1>
        <p className="mt-2 text-sm text-textSecondary">Your account does not have permission to access this resource.</p>
        <Link className="mt-6 inline-block text-sm text-accentCyan hover:underline" to="/">
          Return to home
        </Link>
      </div>
    </div>
  )
}
