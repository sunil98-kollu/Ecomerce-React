import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Typography, Card, CardContent, Button, Divider, Chip, Grid } from '@mui/material';

export default function Invoice() {
  const location = useLocation();
  const navigate = useNavigate();
  const invoiceData = location.state;

  if (!invoiceData) {
    return (
      <Box sx={{ textAlign: 'center', p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 2 }}>
        <Typography variant="h4" color="error" gutterBottom>
          Invoice Not Found
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          This invoice cannot be accessed directly. Please complete a checkout to view an invoice.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/products')}>
          Go to Products
        </Button>
      </Box>
    );
  }

  const { invoiceId, date, items, totalQuantity, totalPrice, gst, discount, finalAmount } = invoiceData;

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto', bgcolor: 'grey.100', minHeight: '100vh' }}>
      <Typography variant="h3" gutterBottom align="center" color="primary">
        Invoice
      </Typography>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="body1"><strong>Invoice ID:</strong> {invoiceId}</Typography>
          <Typography variant="body1"><strong>Date & Time:</strong> {date}</Typography>
        </CardContent>
      </Card>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <Box sx={{ flex: 7 }}>
          <Typography variant="h5" gutterBottom sx={{ borderBottom: 2, borderColor: 'primary.main', pb: 1 }}>
            Purchased Items
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
            {items.map(item => (
              <Card key={item.id} sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
                <Box component="img" src={item.image} alt={item.name} sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1, mr: 2 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2">Price: ${item.price.toFixed(2)}</Typography>
                  <Typography variant="body2">Quantity: {item.quantity}</Typography>
                  <Typography variant="body2">Total: ${(item.price * item.quantity).toFixed(2)}</Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>
        
      </Box>
      <Grid container spacing={2} sx={{ flex: 6 }}>
        <Grid item xs={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Order Summary</Typography>
              <Typography variant="body1">Total Quantity: {totalQuantity}</Typography>
              <Typography variant="body1">Total Price: ${totalPrice.toFixed(2)}</Typography>
              <Typography variant="body1">GST: ${gst.toFixed(2)}</Typography>
              <Typography variant="body1">Discount: ${discount.toFixed(2)}</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography variant="h6" color="success.main"><strong>Final Paid Amount: ${finalAmount.toFixed(2)}</strong></Typography>
            </CardContent>
          </Card>
        </Grid>
       
      </Grid>
       <Grid item xs={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Shipping Address</Typography>
              <Typography variant="body2">John Doe</Typography>
              <Typography variant="body2">123 Main St</Typography>
              <Typography variant="body2">Anytown, USA 12345</Typography>
              <Typography variant="body2">Phone: (123) 456-7890</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Payment Method</Typography>
              <Typography variant="body2">Credit Card ending in ****1234</Typography>
              <Typography variant="body2">Paid on {date}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Order Tracking</Typography>
              <Chip label="Order Placed" color="primary" sx={{ mb: 1 }} />
              <Chip label="Shipped" color="secondary" sx={{ mb: 1 }} />
              <Chip label="Delivered" color="success" />
              <Typography variant="body2" sx={{ mt: 1 }}>Estimated Delivery: 2-3 business days</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Order Details</Typography>
              <Typography variant="body2">Order ID: {invoiceId}</Typography>
              <Typography variant="body2">Order Date: {date}</Typography>
              <Typography variant="body2">Total Items: {totalQuantity}</Typography>
              <Typography variant="body2">Payment Status: Paid</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Return Policy</Typography>
              <Typography variant="body2">Returns accepted within 30 days of delivery.</Typography>
              <Typography variant="body2">Items must be in original condition.</Typography>
              <Button variant="outlined" size="small">Start Return</Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Customer Support</Typography>
              <Typography variant="body2">Need help? Contact us at support@example.com</Typography>
              <Typography variant="body2">Phone: 1-800-123-4567</Typography>
              <Button variant="outlined" size="small">Contact Support</Button>
            </CardContent>
          </Card>
        </Grid>
    </Box>
    
  );
}
