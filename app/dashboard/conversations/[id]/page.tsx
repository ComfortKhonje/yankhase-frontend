'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  mockMessages, 
  conversations as mockConversations, 
  Message, 
  Conversation 
} from '@/lib/mockdata';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Using raw MUI components for internal structure where Atoms are too generic
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';

import { 
  ArrowLeft, 
  Phone, 
  Send, 
  CheckCircle, 
  Edit3, 
  XCircle,
  Clock,
  Bot
} from 'lucide-react';

export default function ConversationPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Data
  const [conversation, setConversation] = useState<Conversation | undefined>(
    mockConversations.find(c => c.id === id)
  );
  
  const [messages, setMessages] = useState<Message[]>(
    mockMessages[id] || []
  );

  // Identify Draft
  const pendingDraftIndex = messages.findIndex(m => m.isDraft);
  const pendingDraft = pendingDraftIndex !== -1 ? messages[pendingDraftIndex] : null;

  // Local State
  const [inputMode, setInputMode] = useState<'draft_review' | 'manual'>('draft_review');
  const [inputText, setInputText] = useState('');
  const [isEditingDraft, setIsEditingDraft] = useState(false);

  // Sync mode with draft existence
  useEffect(() => {
    if (pendingDraft && !isEditingDraft) {
      setInputMode('draft_review');
    } else {
      setInputMode('manual');
    }
  }, [pendingDraft, isEditingDraft]);

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages, inputMode]);

  if (!conversation) {
    return <Box p={4} textAlign="center" color="text.secondary">Conversation not found</Box>;
  }

  // --- Handlers ---

  const handleApprove = () => {
    if (!pendingDraft) return;
    const updatedMessages = [...messages];
    updatedMessages[pendingDraftIndex] = {
      ...pendingDraft,
      isDraft: false,
      timestamp: new Date().toISOString(),
    };
    setMessages(updatedMessages);
    setConversation({ ...conversation, status: 'ai_active', lastMessage: pendingDraft.content });
  };

  const handleReject = () => {
    setIsEditingDraft(true);
    setInputText('');
  };

  const handleEditDraft = () => {
    if (!pendingDraft) return;
    setInputText(pendingDraft.content);
    setIsEditingDraft(true);
  };

  const handleSendManual = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: `m-${Date.now()}`,
      conversationId: id,
      sender: 'business_owner',
      content: inputText,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };

    const activeMessages = pendingDraft 
      ? messages.filter(m => !m.isDraft) 
      : messages;

    setMessages([...activeMessages, newMessage]);
    setConversation({ ...conversation, status: 'human_active', lastMessage: inputText });
    setInputText('');
    setIsEditingDraft(false);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, height: 'calc(100vh - 120px)', gap: 3 }}>
      
      {/* LEFT: Chat Area */}
      <Paper 
        elevation={0}
        sx={{ 
            flexGrow: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            borderRadius: 3, 
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden' 
        }}
      >
        
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'background.paper' }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton onClick={() => router.back()} size="small" sx={{ color: 'text.secondary' }}>
              <ArrowLeft size={20} />
            </IconButton>
            <Box>
              <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>
                  {conversation.customerName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                  {conversation.customerPhone}
              </Typography>
            </Box>
          </Stack>
          <Box>
             {conversation.status === 'ai_active' && <Badge variant="success">AI Handling</Badge>}
             {conversation.status === 'human_active' && <Badge variant="neutral">Manual</Badge>}
             {conversation.status === 'pending_approval' && <Badge variant="warning">Needs Approval</Badge>}
          </Box>
        </Box>

        {/* Message List */}
        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3, bgcolor: '#FAFAFA', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {messages.filter(m => !m.isDraft).map((msg) => (
            <Box 
              key={msg.id} 
              sx={{ 
                  display: 'flex', 
                  justifyContent: msg.sender === 'customer' ? 'flex-start' : 'flex-end',
              }}
            >
              <Paper 
                elevation={0}
                sx={{
                    p: 2,
                    maxWidth: '80%',
                    borderRadius: 3,
                    borderTopLeftRadius: msg.sender === 'customer' ? 0 : 3,
                    borderTopRightRadius: msg.sender !== 'customer' ? 0 : 3,
                    bgcolor: msg.sender === 'customer' ? 'white' : msg.sender === 'ai' ? '#EFF6FF' : '#F0FDF4',
                    border: '1px solid',
                    borderColor: msg.sender === 'customer' ? 'divider' : msg.sender === 'ai' ? '#BFDBFE' : '#BBF7D0',
                    color: msg.sender === 'ai' ? '#1E3A8A' : msg.sender === 'customer' ? 'text.primary' : '#14532D'
                }}
              >
                {msg.sender === 'ai' && (
                  <Stack direction="row" spacing={0.5} alignItems="center" mb={0.5}>
                    <Bot size={12} />
                    <Typography variant="caption" fontWeight={700} sx={{ textTransform: 'uppercase' }}>Yankhase AI</Typography>
                  </Stack>
                )}
                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{msg.content}</Typography>
                <Typography variant="caption" sx={{ display: 'block', textAlign: 'right', mt: 1, opacity: 0.6 }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Typography>
              </Paper>
            </Box>
          ))}
          <div ref={messagesEndRef} />
        </Box>

        {/* INPUT AREA */}
        <Box sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
          
          {/* SCENARIO 1: DRAFT REVIEW */}
          {inputMode === 'draft_review' && pendingDraft ? (
            <Stack spacing={2}>
               <Stack direction="row" spacing={1} alignItems="center">
                  <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: 'secondary.light', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={14} color="#1F8A7A" />
                  </Box>
                  <Typography variant="caption" fontWeight={700} color="secondary.main" sx={{ textTransform: 'uppercase' }}>Draft Suggestion</Typography>
               </Stack>
               
               <Paper variant="outlined" sx={{ p: 2, bgcolor: '#F0FDFA', borderColor: 'secondary.light' }}>
                  <Typography variant="body2">{pendingDraft.content}</Typography>
               </Paper>

               <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
                 <Button 
                    fullWidth
                    variant="secondary"
                    onClick={handleApprove}
                    className="flex items-center gap-2"
                 >
                    <CheckCircle size={18} />
                    Approve & Send
                 </Button>
                 <Button 
                    fullWidth
                    variant="outline"
                    onClick={handleEditDraft}
                    className="flex items-center gap-2"
                 >
                    <Edit3 size={18} />
                    Edit
                 </Button>
                 <Button 
                    variant="ghost" 
                    onClick={handleReject}
                    className="flex items-center gap-2 text-gray-500 hover:text-red-600 hover:bg-red-50 px-4 min-w-[140px]"
                 >
                    <XCircle size={18} />
                    Reject
                 </Button>
               </Stack>
            </Stack>
          ) : (
            
            /* SCENARIO 2: MANUAL INPUT */
            <Stack spacing={2}>
               {isEditingDraft && (
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#FFF7ED', color: '#C2410C', px: 1.5, py: 0.5, borderRadius: 1, width: 'fit-content' }}>
                    <Edit3 size={12} />
                    <Typography variant="caption" fontWeight={600}>Editing Draft (Manual Override Mode)</Typography>
                 </Box>
               )}
               <TextField
                  multiline
                  minRows={3}
                  placeholder="Type your reply..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendManual();
                    }
                  }}
                  variant="outlined"
                  fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
               />
               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.disabled">
                    Press Enter to send
                  </Typography>
                  <Stack direction="row" spacing={1}>
                     {isEditingDraft && (
                       <Button variant="ghost" size="sm" onClick={() => setIsEditingDraft(false)}>
                         Cancel
                       </Button>
                     )}
                     <Button 
                       onClick={handleSendManual} 
                       disabled={!inputText.trim()}
                       variant="primary"
                       className="flex items-center gap-2"
                     >
                       <Send size={16} />
                       Send Reply
                     </Button>
                  </Stack>
               </Box>
            </Stack>
          )}
        </Box>
      </Paper>

      {/* RIGHT: Customer Sidebar */}
      <Box sx={{ width: { xs: '100%', lg: 320 }, flexShrink: 0 }}>
         <Card>
            <Box sx={{ p: 4, bgcolor: '#F9FAFB', borderBottom: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <Avatar sx={{ width: 80, height: 80, bgcolor: 'grey.300', mb: 2, fontSize: '2rem', fontWeight: 700, color: 'grey.600' }}>
                 {conversation.customerName.charAt(0)}
               </Avatar>
               <Typography variant="h6" fontWeight={700}>{conversation.customerName}</Typography>
               <Typography variant="body2" color="text.secondary">Customer</Typography>
            </Box>
            
            <CardContent className="space-y-4">
              <Stack direction="row" spacing={2} alignItems="center">
                 <Phone size={16} className="text-gray-400" />
                 <Typography variant="body2">{conversation.customerPhone}</Typography>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                 <Clock size={16} className="text-gray-400" />
                 <Typography variant="body2">Local Time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute:'2-digit'})}</Typography>
              </Stack>
            </CardContent>

            <Box sx={{ px: 3, py: 1.5, bgcolor: '#F9FAFB', borderTop: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
               <Typography variant="caption" color="text.disabled">ID: {conversation.id}</Typography>
            </Box>
         </Card>

         <Paper sx={{ mt: 3, p: 2, bgcolor: '#EFF6FF', border: '1px solid', borderColor: '#BFDBFE', borderRadius: 2 }} elevation={0}>
            <Stack direction="row" spacing={1} alignItems="center" mb={1}>
               <Bot size={16} className="text-blue-900" />
               <Typography variant="subtitle2" fontWeight={700} color="primary.main">Latest Intent</Typography>
            </Stack>
            <Typography variant="body2" color="primary.dark">
               Appointment Inquiry (High Confidence)
            </Typography>
         </Paper>
      </Box>

    </Box>
  );
}
