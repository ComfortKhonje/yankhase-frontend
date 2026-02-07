'use client';

import React from 'react';
import Chip from '@mui/material/Chip';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral' | 'outline';
  className?: string; 
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ children, variant = 'default', className = '', ...props }, ref) => {
    
    let color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' = 'default';
    let sx: any = {};

    switch (variant) {
      case 'default':
      case 'primary':
        color = 'primary';
        break;
      case 'secondary':
        color = 'secondary';
        break;
      case 'success':
        color = 'success';
        break;
      case 'warning':
        color = 'warning';
        break;
      case 'danger':
        color = 'error';
        break;
      case 'neutral':
        color = 'default';
        break;
      case 'outline':
        color = 'default';
        sx = {
          backgroundColor: 'transparent',
          border: '1px solid currentColor',
        };
        break;
    }

    return (
      <Chip
        ref={ref}
        label={children}
        color={color}
        size="small"
        className={className}
        sx={{
           height: 24,
           fontSize: '0.75rem',
           fontWeight: 600,
           borderRadius: '4px', // Less rounded for strict badge look, or '16px' for pill
           ...sx
        }}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";
