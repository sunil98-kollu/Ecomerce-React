import React from 'react';
import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 3, mt: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            E-Commerce Store
          </Typography>
          <Typography variant="body2">
            Your one-stop shop for all your needs.
          </Typography>
        </Box>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Quick Links
          </Typography>
          <Typography variant="body2">Products</Typography>
          <Typography variant="body2">Cart</Typography>
          <Typography variant="body2">Login</Typography>
        </Box>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Contact Us
          </Typography>
          <Typography variant="body2">Email: support@ecommerce.com</Typography>
          <Typography variant="body2">Phone: +1 (123) 456-7890</Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: 'center', mt: 2, borderTop: 1, pt: 2 }}>
        <Typography variant="body2">
          &copy; 2024 E-Commerce Store. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
