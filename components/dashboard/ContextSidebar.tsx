'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { Badge } from '@/components/ui/badge';

export default function ContextSidebar() {
  const pathname = usePathname();

  // Route-based content
  const renderContent = () => {
    if (pathname.includes('/inbox') || pathname.includes('/conversations')) {
        return (
            <>
                <Typography variant="subtitle2" sx={{ px: 2, mb: 1, color: 'text.secondary', fontWeight: 600, letterSpacing: 0.5 }}>
                    VIEWS
                </Typography>
                <List disablePadding>
                    <ListItemButton selected sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Needs Approval" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                        <Badge variant="warning">3</Badge>
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="AI Active" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                        <Badge variant="success">8</Badge>
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Manual Mode" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                        <Badge variant="neutral">2</Badge>
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Completed" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                    </ListItemButton>
                </List>
                
                <Divider sx={{ my: 3 }} />

                <Typography variant="subtitle2" sx={{ px: 2, mb: 1, color: 'text.secondary', fontWeight: 600, letterSpacing: 0.5 }}>
                    LABELS
                </Typography>
                <List disablePadding>
                    {['Urgent', 'VIP', 'Booking'].map((label) => (
                        <ListItemButton key={label} sx={{ borderRadius: 1.5, mb: 0.5 }}>
                             <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'grey.400', mr: 2 }} />
                             <ListItemText primary={label} primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                        </ListItemButton>
                    ))}
                </List>
            </>
        );
    }

    if (pathname.includes('/settings')) {
        return (
            <>
                <Typography variant="h6" sx={{ px: 2, mb: 3, fontWeight: 700 }}>Settings</Typography>
                <List disablePadding>
                    <ListItemButton selected sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Business Profile" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Notifications" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Team Members" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                        <ListItemText primary="Integrations" />
                    </ListItemButton>
                </List>
            </>
        );
    }
    
    // Default / Home
    return (
        <>
            <Typography variant="h6" sx={{ px: 2, mb: 3, fontWeight: 700 }}>Overview</Typography>
            <List disablePadding>
                <ListItemButton selected sx={{ borderRadius: 1.5, mb: 0.5 }}>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>
                <ListItemButton sx={{ borderRadius: 1.5, mb: 0.5 }}>
                    <ListItemText primary="Activity Log" />
                </ListItemButton>
            </List>
        </>
    );

  };

  return (
    <Box
      sx={{
        width: 240,
        height: '100vh',
        bgcolor: 'background.default', // Slightly darker than paper
        borderRight: '1px solid',
        borderColor: 'divider',
        position: 'fixed',
        left: 72, // After Rail
        top: 0,
        p: 2,
        pt: 4,
        zIndex: 1100,
        display: { xs: 'none', md: 'block' }
      }}
    >
        {renderContent()}
    </Box>
  );
}
