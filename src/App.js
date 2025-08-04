import React, { useEffect, useState } from 'react';
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  CircularProgress,
  Paper,
  Grid,
  Box,
  CssBaseline
} from '@mui/material';
import NetworkGraph from './NetworkGraph';
import Front from './Front';

const App = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://localhost:4000/status')
        .then(res => res.json())
        .then(setData)
        .catch(err => console.error('Fetch error:', err));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <CssBaseline />
      <AppBar position="static" sx={{ background: '#1e1e2f' }}>
        <Toolbar>
          <Typography variant="h5" sx={{ color: 'white' }}>
            📡 Network Traffic Simulator
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {data ? (
          <Paper elevation={4} sx={{ p: 3, borderRadius: 3, background: '#f9f9fb' }}>
            <Grid container spacing={4}>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>
                  Topology
                </Typography>
                <Box sx={{ height: 600, width: '100%', position: 'relative', borderRadius: 2 }}>
                  <NetworkGraph data={data} />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        ) : (
          <Box sx={{ mt: 6, textAlign: 'center' }}>
            <CircularProgress color="primary" />
            <Typography variant="body1" sx={{ mt: 2 }}>
              Loading simulation data...
            </Typography>
          </Box>
        )}
        <Front />
      </Container>
    </>
  );
};

export default App;
