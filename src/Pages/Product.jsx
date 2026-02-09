import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from '../contexts/CartContext.jsx';
import { useSearch } from '../contexts/SearchContext.jsx';
import { Grid, Box, Typography, List, ListItem, ListItemText, Button, Card, CardContent, CardMedia } from '@mui/material';
import FlashSaleBanner from '../Components/CommonComponents/FlashSaleBanner.jsx';

export default function Product() {
  const navigate = useNavigate();
  const { addToCart, getTotalQuantity } = useCart();
  const { searchText } = useSearch();
  const [productData, setProductData] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);


  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const filtered = productData.filter(product =>
      product.category.includes(searchText)
    );
    setFilteredProducts(filtered);
  }, [searchText, productData]);

  const loadData = async () => {
    const resp = await fetch("https://fakestoreapi.com/products");
    const data = await resp.json();
    setProductData(data);
    setFilteredProducts(data);
    console.log(data);
  };

  const handleAddToCart = (product) => {
    addToCart({ id: product.id, name: product.title, price: product.price, image: product.image });
  };

  const handleViewDetails = (id) => {
    navigate(`/products/${id}`);
  };
  const { cartItems } = useCart();
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Box sx={{ p: 3 }}>
      <FlashSaleBanner />
      <Typography variant="h4" gutterBottom>
        Click on products to view Product details
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Grid container spacing={2}>
            {filteredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <Card >
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.image}
                    alt={product.title}
                    sx={{ objectFit: 'contain' }}
                    onClick={() => handleViewDetails(product.id)}
                  />
                  <CardContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                    <Typography gutterBottom variant="h5" component="div" sx={{ minHeight: '3em', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      ${product.price.toFixed(2)}
                    </Typography>
                    <Button variant="contained" fullWidth onClick={() => handleAddToCart(product)}>
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
       
      </Grid>
    </Box>
  );
}


