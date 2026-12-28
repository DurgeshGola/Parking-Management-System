import { createTheme } from '@mui/material/styles';

export const createAppTheme = (mode = 'light') => {
  const isDark = mode === 'dark';

  return createTheme({
  palette: {
    mode,
    primary: {
      main: isDark ? '#55C8B2' : '#123B4A',
      light: isDark ? '#83DDCC' : '#2D6A73',
      dark: isDark ? '#168A7F' : '#0B2631',
      contrastText: isDark ? '#0D1A1E' : '#FFFFFF',
    },
    secondary: {
      main: isDark ? '#70D5C2' : '#157A70',
      light: isDark ? '#A0E9DA' : '#45B5A2',
      dark: isDark ? '#35A895' : '#0E5B54',
      contrastText: isDark ? '#0D1A1E' : '#FFFFFF',
    },
    background: {
      default: isDark ? '#0D171B' : '#F3F8F7',
      paper: isDark ? '#17262C' : '#FFFFFF',
    },
    text: {
      primary: isDark ? '#E8F1EF' : '#18343B',
      secondary: isDark ? '#AEC1C0' : '#587078',
    },
    divider: isDark ? '#31454A' : '#D9E6E3',
    success: {
      main: '#16845D',
    },
    warning: {
      main: '#A85D0A',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      letterSpacing: '-0.5px',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      letterSpacing: '-0.5px',
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          minHeight: 44,
          padding: '9px 22px',
          boxShadow: 'none',
          fontWeight: 600,
          '&:hover': {
            boxShadow: '0 6px 16px rgba(18, 59, 74, 0.14)',
          },
          '&.Mui-focusVisible': {
            outline: '3px solid #45B5A2',
            outlineOffset: 2,
          },
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          ...(isDark && {
            backgroundImage: 'none',
          }),
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#123B4A',
          boxShadow: '0 4px 18px rgba(18, 59, 74, 0.12)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(18, 59, 74, 0.07)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            boxShadow: '0 14px 32px rgba(18, 59, 74, 0.12)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
          },
        },
      },
    },
  },
  shape: {
    borderRadius: 10,
  },
  });
};

const theme = createAppTheme('dark');

export default theme; 