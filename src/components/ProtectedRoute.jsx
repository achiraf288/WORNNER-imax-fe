import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  CircularProgress, 
  Typography, 
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = () => {
      const currentUser = localStorage.getItem("currentUser");
      const user = localStorage.getItem("user");
      
      if (currentUser && user) {
        setIsAuthenticated(true);
        setIsLoading(false);
      } else {
        setIsAuthenticated(false);
        setIsLoading(false);
        setShowLoginDialog(true);
      }
    };

    checkAuth();
  }, []);

  const handleLogin = () => {
    navigate('/login');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  const handleGoBack = () => {
    navigate(-1); // Go back to previous page
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        }}
      >
        <CircularProgress size={60} sx={{ color: '#f472b6' }} />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return (
      <Dialog
        open={showLoginDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
          }
        }}
      >
        <DialogTitle sx={{ 
          textAlign: 'center', 
          color: 'white',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          pb: 1
        }}>
          Login Required
        </DialogTitle>
        <DialogContent sx={{ pb: 2 }}>
          <Typography sx={{ 
            color: 'rgba(255, 255, 255, 0.8)', 
            textAlign: 'center',
            mb: 3
          }}>
            You need to be logged in to book tickets. Please login or create an account to continue.
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              onClick={handleLogin}
              variant="contained"
              startIcon={<LoginIcon />}
              fullWidth
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #f472b6 0%, #ec4899 100%)',
                color: 'white',
                py: 1.5,
                fontWeight: 'bold',
                borderRadius: '12px',
                '&:hover': {
                  background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                }
              }}
            >
              Login
            </Button>
            
            <Button
              onClick={handleRegister}
              variant="outlined"
              startIcon={<PersonAddIcon />}
              fullWidth
              size="large"
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.3)',
                color: 'white',
                py: 1.5,
                fontWeight: 'bold',
                borderRadius: '12px',
                '&:hover': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  background: 'rgba(255, 255, 255, 0.05)',
                }
              }}
            >
              Create Account
            </Button>
          </Box>
        </DialogContent>
        <DialogActions sx={{ pt: 0, pb: 3 }}>
          <Button
            onClick={handleGoBack}
            sx={{
              color: 'rgba(255, 255, 255, 0.6)',
              '&:hover': {
                color: 'rgba(255, 255, 255, 0.8)',
              }
            }}
          >
            Go Back
          </Button>
        </DialogActions>
      </Dialog>
    );
  }

  return children;
};

export default ProtectedRoute;
