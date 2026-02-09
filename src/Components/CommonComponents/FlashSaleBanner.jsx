import React, { useState, useEffect } from 'react';
import { Box, Typography, Alert } from '@mui/material';

const FlashSaleBanner = () => {
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (timeLeft === 0) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <Box sx={{ mb: 3 }}>
      <Alert severity="warning" sx={{ fontSize: '1.2rem', textAlign: 'center' }}>
        <Typography variant="h6">
          Sale will end in {minutes}:{seconds.toString().padStart(2, '0')}
        </Typography>
      </Alert>
    </Box>
  );
};

export default FlashSaleBanner;
