import pb from '@/lib/pocketbase/client'

export async function subscribe(email: string) {
  return pb.collection('subscribers').create({ email })
}
