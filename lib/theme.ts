'use client';

import { createTheme } from '@mui/material/styles';
import { Tomorrow, Outfit } from 'next/font/google';

export const tomorrow = Tomorrow({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap',
});

export const outfit = Outfit({
    weight: ['300', '400', '500', '700'],
    subsets: ['latin'],
    display: 'swap',
});

const theme = createTheme({
    palette: {
        primary: {
            main: '#1E2328', // Charcoal (Brand Anchor)
        },
        secondary: {
            main: '#1F8A7A', // Teal (Brand Accent - Option A)
            contrastText: '#ffffff',
        },
        background: {
            default: '#F9FAFB', // Light Gray (Calm)
            paper: '#ffffff',
        },
        text: {
            primary: '#1E2328',
            secondary: '#4B5563', // Gray-600 equivalent
        },
    },
    typography: {
        fontFamily: outfit.style.fontFamily,
        h1: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 600,
        },
        h2: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 600,
        },
        h3: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 500,
        },
        h4: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 500,
        },
        h5: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 500,
        },
        h6: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 500,
        },
        button: {
            fontFamily: tomorrow.style.fontFamily,
            fontWeight: 500,
            textTransform: 'none', // Calmer feel
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8, // Rounded corners
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none', // Remove weird dark mode gradients if they appear
                }
            }
        }
    },
});

export default theme;
