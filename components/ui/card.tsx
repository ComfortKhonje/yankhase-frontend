'use client';

import React from 'react';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = '', onClick, ...props }, ref) => {
    return (
      <Paper
        ref={ref}
        elevation={0}
        onClick={onClick}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          overflow: 'hidden',
          backgroundColor: 'background.paper',
        }}
        className={className}
        {...props}
      >
        {children}
      </Paper>
    );
  }
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <Box
        ref={ref}
        sx={{
          px: 3,
          py: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
        className={className}
        {...props}
      >
        {children}
      </Box>
    );
  }
);
CardHeader.displayName = "CardHeader";

export const CardContent = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <Box
        ref={ref}
        sx={{ p: 3 }}
        className={className}
        {...props}
      >
        {children}
      </Box>
    );
  }
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <Box
        ref={ref}
        sx={{
          px: 3,
          py: 2,
          bgcolor: 'grey.50',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
        className={className}
        {...props}
      >
        {children}
      </Box>
    );
  }
);
CardFooter.displayName = "CardFooter";
