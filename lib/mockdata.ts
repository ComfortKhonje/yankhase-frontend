export type ConversationStatus = 'pending_approval' | 'ai_active' | 'human_active';

export interface Message {
    id: string;
    conversationId: string;
    sender: 'customer' | 'ai' | 'business_owner';
    content: string;
    timestamp: string;
    status?: 'sent' | 'delivered' | 'read' | 'failed';
    isDraft?: boolean; // For AI suggestions
}

export interface Conversation {
    id: string;
    customerName: string;
    customerPhone: string;
    lastMessage: string;
    lastMessageTimestamp: string;
    status: ConversationStatus;
    unreadCount: number;
}

export const conversations: Conversation[] = [
    {
        id: '1',
        customerName: 'Sarah Jenkins',
        customerPhone: '+27 82 555 1234',
        lastMessage: 'Do you have any appointments available for next Tuesday afternoon?',
        lastMessageTimestamp: '2026-01-14T10:30:00',
        status: 'pending_approval',
        unreadCount: 1,
    },
    {
        id: '2',
        customerName: 'Mike Ross',
        customerPhone: '+27 83 555 5678',
        lastMessage: 'Great, thanks for the info.',
        lastMessageTimestamp: '2026-01-14T09:15:00',
        status: 'ai_active',
        unreadCount: 0,
    },
    {
        id: '3',
        customerName: 'David Kim',
        customerPhone: '+27 72 555 9012',
        lastMessage: 'The pain is getting worse, honestly.',
        lastMessageTimestamp: '2026-01-13T16:45:00',
        status: 'human_active', // Switched because of sensitive content
        unreadCount: 0,
    },
    {
        id: '4',
        customerName: 'Emily Blunt',
        customerPhone: '+27 61 555 3456',
        lastMessage: 'Can you send me the invoice?',
        lastMessageTimestamp: '2026-01-13T14:20:00',
        status: 'pending_approval',
        unreadCount: 1,
    },
];

export const mockMessages: Record<string, Message[]> = {
    '1': [
        {
            id: 'm1',
            conversationId: '1',
            sender: 'customer',
            content: 'Hi, are you open on Saturdays?',
            timestamp: '2026-01-14T10:25:00',
            status: 'read',
        },
        {
            id: 'm2',
            conversationId: '1',
            sender: 'ai',
            content: 'Yes, we are open from 9 AM to 1 PM on Saturdays.',
            timestamp: '2026-01-14T10:25:05',
            status: 'read',
        },
        {
            id: 'm3',
            conversationId: '1',
            sender: 'customer',
            content: 'Do you have any appointments available for next Tuesday afternoon?',
            timestamp: '2026-01-14T10:30:00',
            status: 'read',
        },
        {
            id: 'm4',
            conversationId: '1',
            sender: 'ai',
            content: 'Let me check our schedule for Tuesday afternoon. We have slots at 2:00 PM and 3:30 PM available. Would either of those work for you?',
            timestamp: '2026-01-14T10:30:05',
            isDraft: true, // This is the pending draft
        },
    ],
};
