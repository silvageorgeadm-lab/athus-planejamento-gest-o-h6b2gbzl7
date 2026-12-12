import supabase from '@/lib/supabase/client'

export interface ContactRequestData {
  name: string
  email: string
  phone: string
  institution_type: string
  message: string
}

export async function createContactRequest(data: ContactRequestData) {
  const { error } = await supabase.from('contact_requests').insert(data)
  if (error) throw error
}
