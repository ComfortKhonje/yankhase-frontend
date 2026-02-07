'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import { Home, Inbox, Bot, Image as ImageIcon, Settings, LogOut } from 'lucide-react';
import Avatar from '@mui/material/Avatar';

const NAV_ITEMS = [
  { label: 'Home', icon: Home, href: '/dashboard/home' },
  { label: 'Inbox', icon: Inbox, href: '/dashboard/inbox' },
  { label: 'AI', icon: Bot, href: '/dashboard/ai' },
  { label: 'Media', icon: ImageIcon, href: '/dashboard/media' },
  { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

export default function DashboardRail() {
  const pathname = usePathname();

  return (
    <Box
      sx={{
        width: 72, 
        height: '100vh',
        bgcolor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 3,
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1200
      }}
    >
      {/* Brand Icon (Minimal) */}
      <Box sx={{ mb: 4 }}>
         <Box 
            sx={{ 
                width: 40, 
                height: 40, 
                bgcolor: 'primary.main', 
                borderRadius: 2, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontWeight: 900
            }}
         >
            Y
         </Box>
      </Box>

      {/* Nav Items */}
      <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
        {NAV_ITEMS.map((item) => {
          const isSelected = pathname.startsWith(item.href);
          return (
            <ListItem key={item.label} disablePadding sx={{ display: 'block' }}>
              <Tooltip title={item.label} placement="right" arrow>
                  <ListItemButton
                    component={Link}
                    href={item.href}
                    selected={isSelected}
                    sx={{
                      minHeight: 56,
                      justifyContent: 'center',
                      px: 0,
                      mx: 1.5,
                      borderRadius: 2,
                      flexDirection: 'column',
                      gap: 0.5,
                      '&.Mui-selected': {
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': { bgcolor: 'primary.dark' },
                        '& .MuiListItemIcon-root': { color: 'white' }
                      },
                      '&:hover': {
                         bgcolor: 'action.hover'
                      }
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: 0,
                        justifyContent: 'center',
                        color: isSelected ? 'inherit' : 'text.secondary',
                      }}
                    >
                      <item.icon size={22} strokeWidth={2} />
                    </ListItemIcon>
                    {/* Tiny label for muscle memory */}
                    <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 600, color: 'inherit', opacity: isSelected ? 1 : 0.7 }}>
                        {item.label}
                    </Typography>
                  </ListItemButton>
              </Tooltip>
            </ListItem>
          );
        })}
      </List>

      {/* Bottom: User Profile (Collapsed) */}
      <Box sx={{ mt: 'auto' }}>
          <Tooltip title="Dr. John Doe (Logout)" placement="right">
            <ListItemButton 
                sx={{ 
                    borderRadius: '50%', 
                    p: 0, 
                    width: 40, 
                    height: 40, 
                    justifyContent: 'center',
                    bgcolor: 'primary.light'
                }}
            >
                <Avatar sx={{ width: 40, height: 40, bgcolor: 'transparent', color: 'primary.main', fontSize: '0.9rem', fontWeight: 'bold' }}>JD</Avatar>
            </ListItemButton>
          </Tooltip>
      </Box>
    </Box>
  );
}
