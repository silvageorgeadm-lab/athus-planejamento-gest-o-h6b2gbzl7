import supabase from '@/lib/supabase/client'

export const AVATAR_BUCKET = 'avatars'

export function avatarPublicUrl(path?: string | null) {
  if (!path) return null
  return supabase.storage.from(AVATAR_BUCKET).getPublicUrl(path).data.publicUrl
}

export async function uploadAvatar(userId: string, file: File) {
  const ext = (file.name.split('.').pop() || 'png').toLowerCase()
  const path = `${userId}/avatar-${Date.now()}.${ext}`
  const { error } = await supabase.storage
    .from(AVATAR_BUCKET)
    .upload(path, file, { upsert: true, contentType: file.type })
  if (error) throw error
  return path
}

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, name, company, avatar_path, is_admin, created_at, updated_at')
    .eq('id', userId)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function deleteMyAccount() {
  const { error } = await supabase.rpc('delete_my_account')
  if (error) throw error
}
