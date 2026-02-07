export type Conversation = {
  id: string
  customerName: string
  lastMessage: string
  updatedAt: string
  status: 'ai' | 'human'
}

export type Message = {
  id: string
  conversationId: string
  sender: 'customer' | 'ai' | 'human'
  content: string
  timestamp: string
}

export type User = {
  id: string
  name: string
  role: 'agent' | 'admin'
}
