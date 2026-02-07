'use client';

import React from 'react';
import Box from '@mui/material/Box';
import DashboardRail from '@/components/dashboard/DashboardRail';
import ContextSidebar from '@/components/dashboard/ContextSidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
       {/* 1. Primary Navigation Rail (Fixed Left) */}
       <DashboardRail />

       {/* 2. Context Navigation (Fixed Next to Rail) */}
       <ContextSidebar />

       {/* 3. Main Content Area */}
       <Box
         component="main"
         sx={{
            flexGrow: 1,
            ml: { md: '312px' }, // 72px Rail + 240px Sidebar
            pl: { xs: '88px', md: 0 }, // For mobile fallback if we hide sidebar
            p: 4,
            height: '100vh',
            overflow: 'auto'
         }}
       >
          <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
            {children}
          </Box>
       </Box>
    </Box>
  );
}
