import { useState } from 'react'
import { Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Input from '../components/common/Input.jsx'
import Button from '../components/common/Button.jsx'
import Select from '../components/common/Select.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

const ROLE_OPTIONS = [
  { value: 'INVESTIGATOR', label: 'Investigator' },
  { value: 'ALLOCATOR', label: 'Allocator' },
  { value: 'SUPERVISOR', label: 'Supervisor' },
]

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '', role: 'INVESTIGATOR' })
  const [otp, setOtp] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [otpStep, setOtpStep] = useState(false)
  const [pendingUsername, setPendingUsername] = useState('')
  const { login, verifyOtpAndFinalize } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname

  const validate = () => {
    const next = {}
    if (!form.username.trim()) next.username = 'Username is required.'
    if (!form.password.trim()) next.password = 'Password is required.'
    if (!form.role) next.role = 'Role is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submitLogin = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setErrors({})

    try {
      await login(form)
      setPendingUsername(form.username)
      setOtpStep(true)
      showToast('Password verified. Continue with OTP verification.', 'success')
    } catch (error) {
      setErrors({ api: error?.normalizedMessage || 'Invalid credentials' })
    } finally {
      setLoading(false)
    }
  }

  const submitOtp = async (e) => {
    e.preventDefault()

    if (!/^\d{6}$/.test(otp)) {
      setErrors({ otp: 'Enter a valid six-digit OTP.' })
      return
    }

    setLoading(true)
    setErrors({})

    try {
      if (otp !== '123456') {
        throw new Error('Invalid credentials')
      }
      await verifyOtpAndFinalize({ otp, username: pendingUsername })
      showToast('Login successful.', 'success')
      if (from) navigate(from, { replace: true })
    } catch {
      setErrors({ otp: 'Invalid credentials' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-grid min-h-screen bg-bgPrimary text-textPrimary">
      <div className="relative hidden p-10 lg:block">
        <div className="network-lines absolute inset-0 opacity-20" />
        <div className="relative z-10 rounded-2xl border border-borderColor bg-card/70 p-8 backdrop-blur-md">
          <h1 className="text-4xl font-semibold">NetraGraph</h1>
          <p className="mt-4 text-textSecondary">Secure criminal network analysis access portal.</p>
          <div className="mt-8 rounded-xl border border-accentCyan/40 bg-accentCyan/10 p-4 text-sm text-cyan-100">
            OTP screen is a temporary demonstration implementation and will be replaced with TOTP-based MFA.
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-borderColor bg-card/90 p-6 shadow-glass">
          <div className="mb-6 flex items-center gap-2 text-accentCyan">
            <ShieldCheck size={18} />
            <span className="text-sm font-medium">Authorized Access</span>
          </div>

          {!otpStep ? (
            <form className="space-y-4" onSubmit={submitLogin}>
              <h2 className="text-2xl font-semibold">Secure Login</h2>
              <Input
                id="username"
                label="Username"
                value={form.username}
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                error={errors.username}
              />
              <label className="space-y-2 text-sm text-textSecondary" htmlFor="password">
                <span className="block">Password</span>
                <div className="flex rounded-lg border border-borderColor bg-slate-900/70">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="w-full bg-transparent px-3 py-2 text-textPrimary focus:outline-none"
                    value={form.password}
                    onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="px-3 text-textSecondary hover:text-textPrimary"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password ? <span className="text-xs text-rose-400">{errors.password}</span> : null}
              </label>
              <Select
                id="role"
                label="Role"
                value={form.role}
                onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
                options={ROLE_OPTIONS}
                error={errors.role}
              />
              {errors.api ? <p className="text-sm text-rose-400">{errors.api}</p> : null}
              <Button className="w-full" type="submit" disabled={loading}>
                {loading ? 'Authenticating...' : 'Login'}
              </Button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={submitOtp}>
              <h2 className="text-2xl font-semibold">OTP Verification</h2>
              <p className="text-sm text-textSecondary">
                Enter six-digit OTP. Demo OTP: 123456. This is a temporary implementation.
              </p>
              <Input
                id="otp"
                label="One-Time Password"
                value={otp}
                maxLength={6}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                error={errors.otp}
              />
              <Button className="w-full" type="submit" disabled={loading}>
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
