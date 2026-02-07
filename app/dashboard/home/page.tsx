'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { Activity, MessageCircle, AlertCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>Welcome back, Dr. Doe</Typography>

      <Grid container spacing={4}>
         {/* Summary Cards */}
         <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider' }} elevation={0}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ p: 1, bgcolor: 'primary.light', borderRadius: '50%', color: 'primary.main', mr: 2 }}>
                        <MessageCircle size={24} />
                    </Box>
                    <Typography variant="h6">Total Active</Typography>
                </Box>
                <Typography variant="h3" fontWeight={700}>14</Typography>
                <Typography variant="body2" color="text.secondary">Conversations active today</Typography>
            </Paper>
         </Grid>

         <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'warning.light', bgcolor: '#FFFEF5' }} elevation={0}>
                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ p: 1, bgcolor: 'warning.light', borderRadius: '50%', color: 'warning.main', mr: 2 }}>
                        <AlertCircle size={24} />
                    </Box>
                    <Typography variant="h6">Needs Approval</Typography>
                </Box>
                <Typography variant="h3" fontWeight={700}>3</Typography>
                <Typography variant="body2" color="text.secondary">Drafts waiting for your review</Typography>
            </Paper>
         </Grid>

         <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'success.light', bgcolor: '#F0FDF4' }} elevation={0}>
                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ p: 1, bgcolor: 'success.light', borderRadius: '50%', color: 'success.main', mr: 2 }}>
                        <Activity size={24} />
                    </Box>
                    <Typography variant="h6">AI Handled</Typography>
                </Box>
                <Typography variant="h3" fontWeight={700}>28</Typography>
                <Typography variant="body2" color="text.secondary">Replies sent automatically today</Typography>
            </Paper>
         </Grid>
      </Grid>
    </Box>
  );
}
