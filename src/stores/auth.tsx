import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from 'react'

interface AuthUser {
  id: string
  name: string
  email: string
  company?: string
  passwordHash: string
}

interface AuthContextValue {
  user: Omit<AuthUser, 'passwordHash'> | null
  login: (email: string, password: string) => { success: boolean; message?: string }
  register: (data: { name: string; email: string; password: string; company?: string }) => {
    success: boolean
    message?: string
  }
  logout: () => void
  updateProfile: (data: { name?: string; email?: string; company?: string }) => void
  requestDeletion: () => void
  exportData: () => string
}

const AuthContext = createContext<AuthContextValue | null>(null)
const SESSION_TIMEOUT = 30 * 60 * 1000
const USERS_KEY = 'athus_users'
const CURRENT_USER_KEY = 'athus_current_user'

function getUsers(): AuthUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}
function saveUsers(users: AuthUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}
function hashPassword(pw: string): string {
  let h = 0
  for (let i = 0; i < pw.length; i++) {
    h = (h << 5) - h + pw.charCodeAt(i)
    h |= 0
  }
  return `hash_${h}`
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Omit<AuthUser, 'passwordHash'> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(CURRENT_USER_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        /* intentionally ignored */
      }
    }
  }, [])

  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setUser(null)
      localStorage.removeItem(CURRENT_USER_KEY)
    }, SESSION_TIMEOUT)
  }, [])

  useEffect(() => {
    if (user) {
      resetTimeout()
      const events = ['mousedown', 'keydown', 'touchstart', 'scroll']
      events.forEach((e) => window.addEventListener(e, resetTimeout))
      return () => {
        events.forEach((e) => window.removeEventListener(e, resetTimeout))
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
      }
    }
  }, [user, resetTimeout])

  const login: AuthContextValue['login'] = (email, password) => {
    const users = getUsers()
    const found = users.find((u) => u.email === email)
    if (!found) return { success: false, message: 'E-mail não cadastrado.' }
    if (found.passwordHash !== hashPassword(password))
      return { success: false, message: 'Senha incorreta.' }
    const { passwordHash, ...safe } = found
    setUser(safe)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe))
    resetTimeout()
    return { success: true }
  }

  const register: AuthContextValue['register'] = (data) => {
    const users = getUsers()
    if (users.some((u) => u.email === data.email))
      return { success: false, message: 'E-mail já cadastrado.' }
    const newUser: AuthUser = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      company: data.company,
      passwordHash: hashPassword(data.password),
    }
    users.push(newUser)
    saveUsers(users)
    const { passwordHash, ...safe } = newUser
    setUser(safe)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe))
    resetTimeout()
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(CURRENT_USER_KEY)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }

  const updateProfile: AuthContextValue['updateProfile'] = (data) => {
    if (!user) return
    const users = getUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx === -1) return
    users[idx] = { ...users[idx], ...data }
    saveUsers(users)
    const { passwordHash, ...safe } = users[idx]
    setUser(safe)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe))
  }

  const requestDeletion = () => {
    if (!user) return
    saveUsers(getUsers().filter((u) => u.id !== user.id))
    logout()
  }

  const exportData = () => {
    if (!user) return '{}'
    return JSON.stringify({ ...user, exportedAt: new Date().toISOString() }, null, 2)
  }

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, updateProfile, requestDeletion, exportData }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default function useAuthStore() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthStore must be used within AuthProvider')
  return ctx
}
