import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext.jsx";
import { useSearch } from "../../contexts/SearchContext.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { AppBar, Toolbar, Typography, TextField, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";

export default function Header() {
  const navigate = useNavigate();
  const { getTotalQuantity } = useCart();
  const { searchText, setSearchText } = useSearch();
  const { isAuthenticated, logout } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);

  const handleLogoutClick = () => {
    setOpenDialog(true);
  };

  const handleConfirmLogout = () => {
    logout();
    setOpenDialog(false);
    navigate("/login");
  };

  const handleCancelLogout = () => {
    setOpenDialog(false);
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => navigate("/products")}>
          E-Commerce Store
        </Typography>
        <TextField
          variant="outlined"
          placeholder="Search products..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          sx={{ mr: 2, backgroundColor: 'white', borderRadius: 1,width: '400px' }}
        />
        <Button sx={{ mr: 2, backgroundColor: 'skyblue', borderRadius: 1, color: 'white' }} onClick={() => navigate("/cart")}>
          Cart ({getTotalQuantity()})
        </Button>
        
        {isAuthenticated ? (
          <Button variant="outlined" color="inherit" onClick={handleLogoutClick}>
            Logout
          </Button>
        ) : (
          <Button variant="outlined" color="inherit" onClick={() => navigate("/login")}>
            Login
          </Button>
        )}
      </Toolbar>
      <Dialog open={openDialog} onClose={handleCancelLogout}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to logout?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelLogout} color="primary">
            No
          </Button>
          <Button onClick={handleConfirmLogout} color="primary" autoFocus>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    </AppBar>
  );
}
