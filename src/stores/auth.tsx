import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import pb from '@/lib/pocketbase/client'
import { getErrorMessage, extractFieldErrors, type FieldErrors } from '@/lib/pocketbase/errors'

interface AuthUser {
  id: string
  name: string
  email: string
  company?: string
  avatar?: string
}

interface AuthResult {
  success: boolean
  message?: string
  fieldErrors?: FieldErrors
}

interface AuthContextValue {
  user: AuthUser | null
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  register: (data: {
    name: string
    email: string
    password: string
    company?: string
  }) => Promise<AuthResult>
  logout: () => void
  updateProfile: (data: { name?: string; company?: string; avatar?: File }) => Promise<AuthResult>
  requestDeletion: () => Promise<AuthResult>
  exportData: () => Promise<string>
  requestPasswordReset: (email: string) => Promise<AuthResult>
}

const AuthContext = createContext<AuthContextValue | null>(null)

function toAuthUser(record: Record<string, any>): AuthUser {
  return {
    id: record.id,
    name: record.name || '',
    email: record.email || '',
    company: record.company || '',
    avatar: record.avatar || '',
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(
    pb.authStore.isValid && pb.authStore.record
      ? toAuthUser(pb.authStore.record as Record<string, any>)
      : null,
  )
  const [isAuthenticated, setIsAuthenticated] = useState(pb.authStore.isValid)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = pb.authStore.onChange((_token, record) => {
      if (pb.authStore.isValid && record) {
        setUser(toAuthUser(record as Record<string, any>))
        setIsAuthenticated(true)
      } else {
        setUser(null)
        setIsAuthenticated(false)
      }
    })

    if (pb.authStore.isValid) {
      pb.collection('users')
        .authRefresh()
        .then(() => {
          if (pb.authStore.record) {
            setUser(toAuthUser(pb.authStore.record as Record<string, any>))
            setIsAuthenticated(true)
          }
        })
        .catch(() => {
          pb.authStore.clear()
          setUser(null)
          setIsAuthenticated(false)
        })
        .finally(() => setLoading(false))
    } else {
      if (pb.authStore.record) pb.authStore.clear()
      setLoading(false)
    }

    return () => {
      unsubscribe()
    }
  }, [])

  const login: AuthContextValue['login'] = async (email, password) => {
    try {
      await pb.collection('users').authWithPassword(email, password)
      return { success: true }
    } catch (error) {
      const msg = getErrorMessage(error)
      const friendlyMsg = msg.toLowerCase().includes('failed to authenticate')
        ? 'E-mail ou senha incorretos.'
        : msg
      return { success: false, message: friendlyMsg, fieldErrors: extractFieldErrors(error) }
    }
  }

  const register: AuthContextValue['register'] = async (data) => {
    try {
      await pb.collection('users').create({
        email: data.email,
        password: data.password,
        passwordConfirm: data.password,
        name: data.name,
        company: data.company || '',
      })
      await pb.collection('users').authWithPassword(data.email, data.password)
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error),
        fieldErrors: extractFieldErrors(error),
      }
    }
  }

  const logout = () => {
    pb.authStore.clear()
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateProfile: AuthContextValue['updateProfile'] = async (data) => {
    if (!user) return { success: false, message: 'Não autenticado.' }
    try {
      const formData = new FormData()
      if (data.name !== undefined) formData.append('name', data.name)
      if (data.company !== undefined) formData.append('company', data.company)
      if (data.avatar) formData.append('avatar', data.avatar)
      const updated = await pb.collection('users').update(user.id, formData)
      pb.authStore.save(pb.authStore.token, updated)
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error),
        fieldErrors: extractFieldErrors(error),
      }
    }
  }

  const requestDeletion: AuthContextValue['requestDeletion'] = async () => {
    if (!user) return { success: false, message: 'Não autenticado.' }
    try {
      await pb.collection('users').delete(user.id)
      pb.authStore.clear()
      setUser(null)
      setIsAuthenticated(false)
      return { success: true }
    } catch (error) {
      return { success: false, message: getErrorMessage(error) }
    }
  }

  const exportData: AuthContextValue['exportData'] = async () => {
    if (!user) return '{}'
    try {
      const record = await pb.collection('users').getOne(user.id)
      return JSON.stringify({ ...record, exportedAt: new Date().toISOString() }, null, 2)
    } catch {
      return JSON.stringify({ ...user, exportedAt: new Date().toISOString() }, null, 2)
    }
  }

  const requestPasswordReset: AuthContextValue['requestPasswordReset'] = async (email) => {
    try {
      await pb.collection('users').requestPasswordReset(email)
      return { success: true }
    } catch (error) {
      return { success: false, message: getErrorMessage(error) }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        updateProfile,
        requestDeletion,
        exportData,
        requestPasswordReset,
      }}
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
