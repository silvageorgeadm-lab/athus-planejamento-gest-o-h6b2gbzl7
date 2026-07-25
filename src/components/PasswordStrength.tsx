import { Check, X } from 'lucide-react'

const rules = [
  { label: 'Mínimo de 8 caracteres', test: (pw: string) => pw.length >= 8 },
  { label: 'Letra maiúscula', test: (pw: string) => /[A-Z]/.test(pw) },
  { label: 'Letra minúscula', test: (pw: string) => /[a-z]/.test(pw) },
  { label: 'Número', test: (pw: string) => /[0-9]/.test(pw) },
  { label: 'Caractere especial', test: (pw: string) => /[^A-Za-z0-9]/.test(pw) },
]

export function PasswordStrength({ password }: { password: string }) {
  const passed = rules.filter((r) => r.test(password)).length
  const strength = passed === 0 ? 0 : Math.round((passed / rules.length) * 100)
  const color = strength < 40 ? 'bg-red-500' : strength < 80 ? 'bg-yellow-500' : 'bg-green-500'

  return (
    <div className="space-y-2">
      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${color}`}
          style={{ width: `${strength}%` }}
        />
      </div>
      <ul className="grid grid-cols-2 gap-1">
        {rules.map((r) => {
          const ok = r.test(password)
          return (
            <li
              key={r.label}
              className={`flex items-center gap-1 text-xs ${ok ? 'text-green-600' : 'text-muted-foreground'}`}
            >
              {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
              {r.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
