import { Link } from 'react-router-dom'
import { Network } from 'lucide-react'
import Button from './Button.jsx'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-borderColor/50 bg-bgPrimary/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-textPrimary">
          <Network className="text-accentCyan" size={22} />
          <span className="text-lg font-semibold tracking-wide">NetraGraph</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-textSecondary md:flex">
          <a href="#home" className="hover:text-textPrimary">Home</a>
          <a href="#features" className="hover:text-textPrimary">Features</a>
          <a href="#workflow" className="hover:text-textPrimary">How It Works</a>
          <a href="#security" className="hover:text-textPrimary">Security</a>
        </nav>
        <Link to="/login">
          <Button>Secure Login</Button>
        </Link>
      </div>
    </header>
  )
}
