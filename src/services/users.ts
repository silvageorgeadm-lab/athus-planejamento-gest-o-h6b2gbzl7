import pb from '@/lib/pocketbase/client'

export interface UpdateProfileData {
  name?: string
  company?: string
  avatar?: File
}

export async function updateUserProfile(userId: string, data: UpdateProfileData) {
  const formData = new FormData()
  if (data.name !== undefined) formData.append('name', data.name)
  if (data.company !== undefined) formData.append('company', data.company)
  if (data.avatar) formData.append('avatar', data.avatar)
  return pb.collection('users').update(userId, formData)
}

export async function deleteUserAccount(userId: string) {
  return pb.collection('users').delete(userId)
}

export async function getUserData(userId: string) {
  return pb.collection('users').getOne(userId)
}

export async function requestPasswordReset(email: string) {
  return pb.collection('users').requestPasswordReset(email)
}
