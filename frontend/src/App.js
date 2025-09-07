import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppBar, Toolbar, Typography, Box, Container } from '@mui/material';
import './App.css';
import BusinessManager from './components/BusinessManager';

// Create a Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position='static'>
          <Toolbar>
            <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
              🤖 AI Content Generator
            </Typography>
            <Typography variant='body2'>
              Interview Project - Lead Oracle AI
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth='lg' sx={{ mt: 3, mb: 3 }}>
          <BusinessManager />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
