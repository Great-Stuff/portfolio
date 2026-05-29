import { extendTheme } from '@mui/joy/styles';

const theme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        background: {
          body: '#f8f9fa',
          surface: '#ffffff',
          popup: '#f1f3f5',
        },
        warning: {
          "300": "#fefefe",
          "400": "#fefefe",
          "500": "#fefefe",
        }
      },
    },
    dark: {
      palette: {
        background: {
          body: '#121212',
          surface: '#1e1e1e',
          popup: '#2a2a2a',
        },
      },
    },
  },
});

export default theme;
