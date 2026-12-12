import supabase from '@/lib/supabase/client'

export async function subscribe(email: string) {
  const { error } = await supabase.from('subscribers').insert({ email: email.trim() })
  if (error) throw error
}
