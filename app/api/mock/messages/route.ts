import data from '@/mocks/messages.json'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const conversationId = searchParams.get('conversationId')
  const filtered = data.filter(
    (m) => m.conversationId === conversationId
  )
  return Response.json(filtered)
}
