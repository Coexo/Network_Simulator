import React, { useEffect, useState } from 'react';
import {
  Typography,
  Container,
  Grid,
  Paper,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
} from '@mui/material';

const Front = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://localhost:4000/status')
        .then(res => res.json())
        .then(setData);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!data) return <CircularProgress style={{ margin: 50 }} />;

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          {/* Queues */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Node Queues
              </Typography>
              <Grid container spacing={2}>
                {Object.entries(data.queues).map(([node, queue]) => (
                  <Grid item xs={6} key={node}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                      <Typography variant="h5">{node}</Typography>
                      <Typography variant="body1">
                        {queue.length} packets in queue
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>

          {/* Link */}
          <Grid item xs={12} md={6}>
      <Paper elevation={4} sx={{ p: 3, background: 'linear-gradient(to bottom, #ffffff, #f1f1f1)', borderRadius: 3 }}>

              <Typography variant="h6" gutterBottom>
                Link Load Statistics
              </Typography>
              <TableContainer>
                <Table sx={{ minWidth: 350 }} size="small">
                  <TableHead sx={{ backgroundColor: '#1976d2' }}>
                    <TableRow>
                      <TableCell sx={{ color: '#fff' }}>From</TableCell>
                      <TableCell sx={{ color: '#fff' }}>To</TableCell>
                      <TableCell sx={{ color: '#fff' }}>Load</TableCell>
                      <TableCell sx={{ color: '#fff' }}>Capacity</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {data.linkUsage.map((link, index) => (
                      <TableRow key={index}>
                        <TableCell>{link.from}</TableCell>
                        <TableCell>{link.to}</TableCell>
                        <TableCell>{link.load}</TableCell>
                        <TableCell>{link.capacity}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Front;
