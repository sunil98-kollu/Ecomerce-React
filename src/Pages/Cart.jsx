import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext.jsx";
import { Box, Typography, Card, CardContent, Button, Divider, TextField, FormControlLabel, Checkbox } from "@mui/material";

export default function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    getTotalQuantity,
    getTotalPrice,
    getGST,
    getDiscount,
    getFinalAmount,
  } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const invoiceId = Date.now().toString();
    const invoiceData = {
      invoiceId,
      date: new Date().toLocaleString(),
      items: cartItems,
      totalQuantity: getTotalQuantity(),
      totalPrice: getTotalPrice(),
      gst: getGST(),
      discount: getDiscount(),
      finalAmount: getFinalAmount(),
    };
    cartItems.forEach((item) => removeFromCart(item.id));
    navigate(`/invoice/${invoiceId}`, { state: invoiceData });
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto', bgcolor: 'grey.100', minHeight: '100vh' }}>
      <Typography variant="h3" gutterBottom align="center" color="primary">
        Cart
      </Typography>
      {cartItems.length === 0 ? (
        <Typography variant="body1" align="center">Your cart is empty.</Typography>
      ) : (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
            {cartItems.map((item) => (
              <Card key={item.id} sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
                <Box component="img" src={item.image} alt={item.name} sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, mr: 2 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2">Price: ${item.price.toFixed(2)}</Typography>
                  <Typography variant="body2">Quantity: {item.quantity}</Typography>
                  <Typography variant="body2">Total: ${(item.price * item.quantity).toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button variant="outlined" onClick={() => increaseQuantity(item.id)}>➕</Button>
                  <Button variant="outlined" onClick={() => decreaseQuantity(item.id)}>➖</Button>
                  <Button variant="contained" color="error" onClick={() => removeFromCart(item.id)}>
                    Delete
                  </Button>
                </Box>
              </Card>
            ))}
          </Box>
          
           <Box sx={{ flex: 1 }}>
              <Card sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Shipping Estimate</Typography>
                  <TextField label="Enter ZIP Code" variant="outlined" size="small" fullWidth />
                  <Typography variant="body2" sx={{ mt: 1 }}>Free shipping on orders over $25</Typography>
                </CardContent>
              </Card>
              <Card sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Gift Options</Typography>
                  <FormControlLabel control={<Checkbox />} label="This order contains a gift" />
                  <Typography variant="body2">Add a gift message</Typography>
                  <TextField label="Gift Message" variant="outlined" size="small" fullWidth multiline rows={2} />
                </CardContent>
              </Card>
              <Card sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Promotional Code</Typography>
                  <TextField label="Enter Promo Code" variant="outlined" size="small" fullWidth />
                  <Button variant="outlined" fullWidth size="small" sx={{ mt: 1 }}>Apply</Button>
                </CardContent>
              </Card>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Save for Later</Typography>
                  <Typography variant="body2">Move items to save for later</Typography>
                  <Button variant="outlined" fullWidth size="small">Save All</Button>
                </CardContent>
              </Card>
            </Box>
            <Box sx={{ display: 'flex', gap: 3 }}>
            <Box sx={{ flex: 3 }}>
              <Card>
                <CardContent>
                  <Typography variant="h5" gutterBottom>Summary</Typography>
                  <Typography variant="body1">Total Quantity: {getTotalQuantity()}</Typography>
                  <Typography variant="body1">Total Price: ${getTotalPrice().toFixed(2)}</Typography>
                  <Typography variant="body1">GST (18%): ${getGST().toFixed(2)}</Typography>
                  <Typography variant="body1">Discount: ${getDiscount().toFixed(2)}</Typography>
                  <Typography variant="h6" color="success.main">
                    Final Amount: ${getFinalAmount().toFixed(2)}
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={handleCheckout}
                    disabled={cartItems.length === 0}
                  >
                    Checkout
                  </Button>
                </CardContent>
              </Card>
            </Box>
           
          </Box>
        </>
      )}
    </Box>
  );
}
