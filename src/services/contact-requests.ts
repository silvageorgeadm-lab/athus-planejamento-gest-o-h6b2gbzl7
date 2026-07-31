import pb from '@/lib/pocketbase/client'

export interface ContactRequestData {
  name: string
  email: string
  phone: string
  institution_type: string
  message: string
}

export async function createContactRequest(data: ContactRequestData) {
  return pb.collection('contact_requests').create(data)
}
