'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import { Conversation, ConversationStatus } from '@/lib/mockdata';
import { Bot, User, Clock, Check, Pencil, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ConsoleCardProps {
  conversation: Conversation;
  onClick: () => void;
}

export default function ConsoleCard({ conversation, onClick }: ConsoleCardProps) {
  
  const isPending = conversation.status === 'pending_approval';

  return (
    <Paper
       onClick={onClick}
       elevation={0}
       sx={{
          p: 2,
          border: '1px solid',
          borderColor: isPending ? 'warning.main' : 'divider',
          borderRadius: 2,
          bgcolor: isPending ? '#FFFEF5' : 'white',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          '&:hover': {
              borderColor: 'primary.main',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }
       }}
    >
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Avatar sx={{ width: 32, height: 32, fontSize: '0.8rem', bgcolor: 'primary.main' }}>
                    {conversation.customerName.charAt(0)}
                </Avatar>
                <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1 }}>{conversation.customerName}</Typography>
                    <Typography variant="caption" color="text.secondary">WhatsApp • +27 82 123 4567</Typography>
                </Box>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
                 <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                    {new Date(conversation.lastMessageTimestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </Typography>
                 {conversation.status === 'pending_approval' && <Badge variant="warning">Needs Approval</Badge>}
                 {conversation.status === 'ai_active' && <Badge variant="success">AI Active</Badge>}
                 {conversation.status === 'human_active' && <Badge variant="neutral">Manual</Badge>}
            </Box>
        </Box>

        {/* Content Preview */}
        <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.primary', mb: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                <span style={{color: '#6B7280', marginRight: 4 }}>Customer:</span> 
                {conversation.lastMessage}
            </Typography>
            
            {/* AI Draft Preview */}
            {isPending && (
                <Box sx={{ p: 1.5, bgcolor: 'white', border: '1px dashed', borderColor: 'secondary.main', borderRadius: 1.5 }}>
                    <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                        <Bot size={14} className="text-teal-600" />
                        <Typography variant="caption" color="secondary.main" fontWeight={700}>AI Draft</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                        "Yes, we have a slot available at 2:00 PM this Friday. Would needed to book that for you?"
                    </Typography>
                </Box>
            )}
        </Box>

        {/* Quick Actions (Footer) */}
        <Stack direction="row" spacing={1} justifyContent="flex-end">
             {isPending ? (
                 <>
                    <Button size="small" variant="outlined" color="error" startIcon={<X size={14} />} sx={{ borderRadius: 2 }}>Reject</Button>
                    <Button size="small" variant="outlined" startIcon={<Pencil size={14} />} sx={{ borderRadius: 2 }}>Edit</Button>
                    <Button size="small" variant="contained" color="secondary" startIcon={<Check size={14} />} sx={{ borderRadius: 2 }}>Approve</Button>
                 </>
             ) : (
                 <Button size="small" variant="text" sx={{ color: 'text.secondary' }}>View Conversation</Button>
             )}
        </Stack>
    </Paper>
  );
}
