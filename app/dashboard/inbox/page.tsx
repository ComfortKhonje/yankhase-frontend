'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Conversation, conversations as initialConversations } from '@/lib/mockdata';
import { Input } from '@/components/ui/input';
import { Search, Filter, RefreshCw } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import ConsoleCard from '@/components/dashboard/ConsoleCard';

export default function ConsolePage() {
  const router = useRouter();
  const [conversations] = useState<Conversation[]>(initialConversations);
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Filter Logic (Search Only - Filter sidebar handles the rest in V2)
  const filteredConversations = conversations.filter((conv) => {
    return conv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           conv.customerPhone.includes(searchQuery);
  });

  return (
    <Box sx={{ pb: 6 }}>
      {/* Console Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
         <Box>
            <Typography variant="h4" sx={{ mb: 1 }}>Operations Console</Typography>
            <Typography variant="body2" color="text.secondary">
               Overview of {filteredConversations.length} active conversations.
            </Typography>
         </Box>
         
         <Box sx={{ display: 'flex', gap: 2 }}>
         <Box sx={{ width: 280, position: 'relative' }}>
             <Search size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
             <Input 
                 placeholder="Search operations..." 
                 value={searchQuery}
                 onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                 className="pl-10"
             />
         </Box>
            <Button variant="outlined" startIcon={<Filter size={16} />}>
                Filter
            </Button>
            <IconButton>
                <RefreshCw size={18} />
            </IconButton>
         </Box>
      </Box>

      {/* Grid of Console Cards */}
      <Grid container spacing={3}>
         {filteredConversations.map((conv) => (
             <Grid size={{ xs: 12, lg: 6, xl: 4 }} key={conv.id}>
                 <ConsoleCard 
                    conversation={conv} 
                    onClick={() => router.push(`/dashboard/conversations/${conv.id}`)}
                 />
             </Grid>
         ))}
      </Grid>
    </Box>
  );
}
