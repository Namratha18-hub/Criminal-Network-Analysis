import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { setApiAuthHandlers } from '../services/api'
import { ROLE_ROUTE_MAP } from '../utils/constants'
import Modal from '../components/common/Modal.jsx'
import Button from '../components/common/Button.jsx'

const AuthContext = createContext(null)

const WARN_TIMEOUT_MS = 9 * 60 * 1000
const LOGOUT_TIMEOUT_MS = 10 * 60 * 1000

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [warningOpen, setWarningOpen] = useState(false)
  const warnTimer = useRef(null)
  const logoutTimer = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  const clearTimers = useCallback(() => {
    if (warnTimer.current) clearTimeout(warnTimer.current)
    if (logoutTimer.current) clearTimeout(logoutTimer.current)
  }, [])

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // logout should continue even if backend session already expired
    }
    clearTimers()
    setWarningOpen(false)
    setUser(null)
    if (location.pathname !== '/login') navigate('/login')
  }, [clearTimers, navigate, location.pathname])

  const registerActivityWatchers = useCallback(() => {
    clearTimers()

    warnTimer.current = setTimeout(() => setWarningOpen(true), WARN_TIMEOUT_MS)
    logoutTimer.current = setTimeout(() => logout(), LOGOUT_TIMEOUT_MS)
  }, [clearTimers, logout])

  const refreshSession = useCallback(async () => {
    setLoading(true)
    try {
      const data = await authService.me()
      const currentUser = data?.user || data
      setUser(currentUser)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    setApiAuthHandlers({
      handleUnauthorized: () => {
        setUser(null)
        navigate('/login')
      },
      handleForbidden: () => {
        navigate('/unauthorized')
      },
    })

    refreshSession()
  }, [navigate, refreshSession])

  useEffect(() => {
    if (!user) {
      clearTimers()
      return
    }

    const onUserActivity = () => {
      setWarningOpen(false)
      registerActivityWatchers()
    }

    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart']
    events.forEach((event) => window.addEventListener(event, onUserActivity))
    registerActivityWatchers()

    return () => {
      events.forEach((event) => window.removeEventListener(event, onUserActivity))
      clearTimers()
    }
  }, [clearTimers, registerActivityWatchers, user])

  const login = async ({ username, password, role }) => {
    const data = await authService.login({ username, password, role })
    return data
  }

  const verifyOtpAndFinalize = async ({ otp, username }) => {
    const data = await authService.verifyOtp({ otp, username })
    const verifiedUser = data?.user || data
    setUser(verifiedUser)
    setWarningOpen(false)
    registerActivityWatchers()
    navigate(ROLE_ROUTE_MAP[verifiedUser?.role] || '/login')
    return data
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
      refreshSession,
      verifyOtpAndFinalize,
      isAuthenticated: Boolean(user),
    }),
    [loading, logout, refreshSession, user],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
      <Modal
        open={warningOpen}
        onClose={() => setWarningOpen(false)}
        title="Session Timeout Warning"
        footer={[
          <Button key="logout" variant="secondary" onClick={logout}>
            Logout now
          </Button>,
          <Button
            key="continue"
            onClick={() => {
              setWarningOpen(false)
              registerActivityWatchers()
            }}
          >
            Stay signed in
          </Button>,
        ]}
      >
        <p className="text-sm text-textSecondary">
          You have been inactive for a while. For security, your session will expire in under one minute.
        </p>
      </Modal>
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
