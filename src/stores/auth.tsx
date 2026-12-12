import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import supabase from '@/lib/supabase/client'
import { getErrorMessage, extractFieldErrors, type FieldErrors } from '@/lib/supabase/errors'
import { avatarPublicUrl, deleteMyAccount, getProfile, uploadAvatar } from '@/services/users'

interface AuthUser {
  id: string
  name: string
  email: string
  company?: string
  /** URL pública da foto de perfil (vazia se não houver). */
  avatar?: string
  avatarPath?: string
  isAdmin?: boolean
}

interface AuthResult {
  success: boolean
  /** Cadastro criado, mas aguardando confirmação por e-mail. */
  pendingConfirmation?: boolean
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
  updatePassword: (password: string) => Promise<AuthResult>
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function loadUser(authUser: User): Promise<AuthUser> {
  const base: AuthUser = {
    id: authUser.id,
    email: authUser.email || '',
    name: (authUser.user_metadata?.name as string) || '',
    company: (authUser.user_metadata?.company as string) || '',
    avatar: '',
  }
  try {
    const profile = await getProfile(authUser.id)
    if (!profile) return base
    return {
      ...base,
      name: profile.name || base.name,
      company: profile.company || base.company,
      avatarPath: profile.avatar_path || undefined,
      avatar: avatarPublicUrl(profile.avatar_path) || '',
      isAdmin: profile.is_admin,
    }
  } catch {
    return base
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const apply = async (authUser: User | null) => {
      if (!authUser) {
        if (!active) return
        setUser(null)
        setIsAuthenticated(false)
        return
      }
      const u = await loadUser(authUser)
      if (!active) return
      setUser(u)
      setIsAuthenticated(true)
    }

    supabase.auth
      .getSession()
      .then(({ data }) => apply(data.session?.user ?? null))
      .finally(() => active && setLoading(false))

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      // Não aguardar chamadas ao Supabase dentro do callback (evita deadlock do client).
      setTimeout(() => {
        void apply(session?.user ?? null)
      }, 0)
    })

    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const login: AuthContextValue['login'] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { success: false, message: getErrorMessage(error) }
    return { success: true }
  }

  const register: AuthContextValue['register'] = async (data) => {
    const { data: res, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { name: data.name, company: data.company || '' },
        emailRedirectTo: `${window.location.origin}/painel`,
      },
    })
    if (error) {
      return {
        success: false,
        message: getErrorMessage(error),
        fieldErrors: extractFieldErrors(error),
      }
    }
    if (!res.session) return { success: true, pendingConfirmation: true }
    return { success: true }
  }

  const logout = () => {
    void supabase.auth.signOut()
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateProfile: AuthContextValue['updateProfile'] = async (data) => {
    if (!user) return { success: false, message: 'Não autenticado.' }
    try {
      const patch: Record<string, string> = {}
      if (data.name !== undefined) patch.name = data.name
      if (data.company !== undefined) patch.company = data.company
      if (data.avatar) patch.avatar_path = await uploadAvatar(user.id, data.avatar)
      const { error } = await supabase.from('profiles').update(patch).eq('id', user.id)
      if (error) throw error
      if (data.avatar && user.avatarPath && user.avatarPath !== patch.avatar_path) {
        await supabase.storage.from('avatars').remove([user.avatarPath])
      }
      const { data: authData } = await supabase.auth.getUser()
      if (authData.user) setUser(await loadUser(authData.user))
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
      await deleteMyAccount()
      await supabase.auth.signOut()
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
      const profile = await getProfile(user.id)
      return JSON.stringify(
        { email: user.email, ...profile, exportedAt: new Date().toISOString() },
        null,
        2,
      )
    } catch {
      return JSON.stringify({ ...user, exportedAt: new Date().toISOString() }, null, 2)
    }
  }

  const requestPasswordReset: AuthContextValue['requestPasswordReset'] = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    })
    if (error) return { success: false, message: getErrorMessage(error) }
    return { success: true }
  }

  const updatePassword: AuthContextValue['updatePassword'] = async (password) => {
    const { error } = await supabase.auth.updateUser({ password })
    if (error) return { success: false, message: getErrorMessage(error) }
    return { success: true }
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
        updatePassword,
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
