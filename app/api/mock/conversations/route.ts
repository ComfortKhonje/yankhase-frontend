import data from '@/mocks/conversations.json'

export async function GET() {
  return Response.json(data)
}
