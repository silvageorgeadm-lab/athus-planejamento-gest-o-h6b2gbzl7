export type FieldErrors = Record<string, string>

interface PgLikeError {
  code?: string
  message?: string
  details?: string
}

const translations: Record<string, string> = {
  'Invalid login credentials': 'E-mail ou senha incorretos.',
  'User already registered': 'Este e-mail já está cadastrado.',
  'Email not confirmed': 'Confirme seu e-mail antes de entrar.',
  'Password should be at least 8 characters.': 'A senha deve ter pelo menos 8 caracteres.',
}

/** Extrai erros por campo de um erro do Supabase (equivalente ao helper do PocketBase). */
export function extractFieldErrors(error: unknown): FieldErrors {
  const e = error as PgLikeError | null
  if (!e || typeof e !== 'object') return {}
  // 23505 = unique_violation (ex.: e-mail já inscrito na newsletter)
  if (e.code === '23505') return { email: 'E-mail já cadastrado.' }
  // 23514 = check_violation
  if (e.code === '23514') {
    const m = `${e.message ?? ''} ${e.details ?? ''}`
    if (m.includes('email')) return { email: 'E-mail inválido.' }
    if (m.includes('message')) return { message: 'Mensagem inválida.' }
    if (m.includes('name')) return { name: 'Nome inválido.' }
  }
  return {}
}

export function getErrorMessage(error: unknown): string {
  const fe = Object.values(extractFieldErrors(error))
  if (fe.length > 0) return fe.join(' ')
  const msg =
    error && typeof error === 'object' && 'message' in error
      ? String((error as { message: unknown }).message)
      : ''
  if (!msg) return 'Ocorreu um erro inesperado.'
  return translations[msg] ?? msg
}
