import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Avatar,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fade,
  Zoom,
  Slide,
  Chip,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  CalendarToday,
  LocationOn,
  Edit,
  Logout,
  Settings,
  AccountCircle,
  Movie,
  BookmarkBorder,
  History,
  Lock,
  Save,
  Close,
  TrendingUp,
  Star,
  Theaters,
} from '@mui/icons-material';

const Profile = ({ darkMode }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    joinDate: 'January 15, 2024',
    location: 'New York, USA',
    avatar: null,
  });

  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    location: user.location,
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // User activity state
  const [userActivity, setUserActivity] = useState({
    moviesWatched: 0,
    favorites: 0,
    bookings: 0,
    daysActive: 0,
    recentMovies: [],
    upcomingBookings: [],
  });

  // Load user data from localStorage on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem('userCredentials');
    const currentUser = localStorage.getItem('currentUser');
    
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(prevUser => ({
        ...prevUser,
        name: userData.fullName || userData.name || 'User',
        email: userData.email || 'user@example.com',
        joinDate: userData.joinDate || new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
      }));
      setEditForm({
        name: userData.fullName || userData.name || 'User',
        email: userData.email || 'user@example.com',
        phone: userData.phone || '+1 234 567 8900',
        location: userData.location || 'New York, USA',
      });
    }
    
    if (currentUser) {
      const currentData = JSON.parse(currentUser);
      setUser(prevUser => ({
        ...prevUser,
        ...currentData,
      }));
      setEditForm(prevForm => ({
        ...prevForm,
        ...currentData,
      }));
    }
  }, []);

  // Update editForm when user data changes
  useEffect(() => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      location: user.location,
    });
  }, [user]);

  // Load and calculate user activity data
  useEffect(() => {
    const loadUserActivity = () => {
      // Get stored activity data or initialize with defaults
      const storedActivity = localStorage.getItem('userActivity');
      const storedFavorites = localStorage.getItem('favorites');
      const storedBookings = localStorage.getItem('userBookings');
      
      let activity = {
        moviesWatched: 0,
        favorites: 0,
        bookings: 0,
        daysActive: 0,
        recentMovies: [],
        upcomingBookings: [],
      };

      // Parse real data from localStorage
      let favorites = [];
      let bookings = [];
      
      if (storedFavorites) {
        try {
          favorites = JSON.parse(storedFavorites);
        } catch (e) {
          favorites = [];
        }
      }
      
      if (storedBookings) {
        try {
          bookings = JSON.parse(storedBookings);
        } catch (e) {
          bookings = [];
        }
      }

      if (storedActivity) {
        activity = JSON.parse(storedActivity);
        // Update with real counts
        activity.favorites = Array.isArray(favorites) ? favorites.length : 0;
        activity.bookings = Array.isArray(bookings) ? bookings.length : 0;
      } else {
        // Calculate days active from join date
        const joinDate = user.joinDate || new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
        const joinDateTime = new Date(joinDate);
        const today = new Date();
        const diffTime = Math.abs(today - joinDateTime);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        activity = {
          moviesWatched: Math.floor(Math.random() * 50) + 10, // Simulated data
          favorites: Array.isArray(favorites) ? favorites.length : 0, // Real data
          bookings: Array.isArray(bookings) ? bookings.length : 0, // Real data
          daysActive: diffDays,
          recentMovies: [
            { id: 1, title: "The Matrix", date: "2024-01-15", rating: 4.5 },
            { id: 2, title: "Inception", date: "2024-01-10", rating: 4.8 },
            { id: 3, title: "Interstellar", date: "2024-01-05", rating: 4.7 },
          ],
          upcomingBookings: Array.isArray(bookings) ? bookings.slice(0, 3).map(booking => ({
            id: booking.id || Math.random().toString(36).substr(2, 9),
            movie: booking.movieTitle || booking.movie?.title || "Movie Title",
            date: booking.date || new Date().toISOString().split('T')[0],
            time: booking.time || "7:30 PM",
            seats: booking.seats || "A12, A13"
          })) : [
            { id: 1, movie: "Dune: Part Two", date: "2024-02-15", time: "7:30 PM", seats: "A12, A13" },
            { id: 2, movie: "Oppenheimer", date: "2024-02-20", time: "8:00 PM", seats: "B5, B6" },
          ],
        };
        
        // Save to localStorage
        localStorage.setItem('userActivity', JSON.stringify(activity));
      }
      
      setUserActivity(activity);
    };

    loadUserActivity();
    
    // Listen for changes in favorites and bookings
    const handleStorageChange = () => {
      loadUserActivity();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('favoritesUpdated', handleStorageChange);
    window.addEventListener('bookingsUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
      window.removeEventListener('bookingsUpdated', handleStorageChange);
    };
  }, [user.joinDate]);

  const menuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // Clear user session and redirect to login
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    window.location.href = '/';
    handleMenuClose();
  };

  const handleEditProfile = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      location: user.location,
    });
    setEditDialogOpen(true);
    handleMenuClose();
  };

  const handleSettings = () => {
    // Handle settings logic here
    console.log('Opening settings...');
    handleMenuClose();
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleEditFormChange = (field) => (event) => {
    setEditForm({ ...editForm, [field]: event.target.value });
  };

  const handlePasswordFormChange = (field) => (event) => {
    setPasswordForm({ ...passwordForm, [field]: event.target.value });
  };

  const handleSaveProfile = () => {
    // Validate form
    if (!editForm.name || !editForm.email) {
      setSnackbar({
        open: true,
        message: 'Name and email are required',
        severity: 'error',
      });
      return;
    }

    // Update user data
    const updatedUser = { ...user, ...editForm };
    setUser(updatedUser);
    
    // Save to localStorage
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    // Also update userCredentials if it exists
    const storedCredentials = localStorage.getItem('userCredentials');
    if (storedCredentials) {
      const credentials = JSON.parse(storedCredentials);
      const updatedCredentials = { ...credentials, ...editForm };
      localStorage.setItem('userCredentials', JSON.stringify(updatedCredentials));
    }
    
    // Dispatch custom events to notify other components
    window.dispatchEvent(new CustomEvent('userUpdated', { 
      detail: updatedUser 
    }));
    window.dispatchEvent(new CustomEvent('profileUpdated', { 
      detail: updatedUser 
    }));
    
    setEditDialogOpen(false);
    
    // Show success message
    setSnackbar({
      open: true,
      message: 'Profile updated successfully!',
      severity: 'success',
    });
  };

  const handleChangePassword = () => {
    // Validate password form
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      setSnackbar({
        open: true,
        message: 'Current password and new password are required',
        severity: 'error',
      });
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setSnackbar({
        open: true,
        message: 'New passwords do not match',
        severity: 'error',
      });
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setSnackbar({
        open: true,
        message: 'Password must be at least 6 characters long',
        severity: 'error',
      });
      return;
    }

    // Simulate password change
    setPasswordDialogOpen(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    
    setSnackbar({
      open: true,
      message: 'Password changed successfully!',
      severity: 'success',
    });
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      pt: 12, 
      pb: 4, 
      position: 'relative',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #2d1b69 100%)',
      overflow: 'hidden'
    }}>
      {/* Modern Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(120, 119, 198, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(255, 119, 198, 0.1) 0%, transparent 50%),
            linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.02) 50%, transparent 70%)
          `,
          backgroundSize: '100% 100%, 100% 100%, 20px 20px',
        }}
      />
      
      {/* Animated Gradient Orbs */}
      <Box
        sx={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          top: '-10%',
          left: '-10%',
          animation: 'pulse 4s ease-in-out infinite',
          '@keyframes pulse': {
            '0%, 100%': { transform: 'scale(1)', opacity: 0.7 },
            '50%': { transform: 'scale(1.1)', opacity: 0.9 }
          }
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%)',
          bottom: '-5%',
          right: '-5%',
          animation: 'pulse 5s ease-in-out infinite reverse',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Modern Header */}
        <Fade in={true} timeout={800}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Box sx={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: 3,
              p: 3,
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '30px',
              mb: 4
            }}>
              <Box sx={{
                width: 60,
                height: 60,
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)'
              }}>
                <AccountCircle sx={{ fontSize: '2.5rem', color: '#fff' }} />
              </Box>
              <Box sx={{ textAlign: 'left' }}>
                <Typography 
                  variant="h2" 
                  fontWeight="800" 
                  sx={{ 
                    background: 'linear-gradient(135deg, #fff 0%, #e5e7eb 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    letterSpacing: 1,
                    fontSize: { xs: '2rem', md: '3rem' },
                    lineHeight: 1.2
                  }}
                >
                  Profile Dashboard
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: 'rgba(255,255,255,0.7)',
                    fontWeight: 500,
                    mt: 0.5
                  }}
                >
                  Manage your account and preferences
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
              <Chip 
                label={`${userActivity.daysActive} Days Active`}
                icon={<TrendingUp />}
                sx={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  fontWeight: 600,
                  px: 3,
                  py: 1.5,
                  fontSize: '0.9rem',
                  borderRadius: '20px',
                  '& .MuiChip-icon': {
                    color: '#8b5cf6'
                  }
                }}
              />
              <Chip 
                label={`${userActivity.favorites} Favorites`}
                icon={<Star />}
                sx={{
                  background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  fontWeight: 600,
                  px: 3,
                  py: 1.5,
                  fontSize: '0.9rem',
                  borderRadius: '20px',
                  '& .MuiChip-icon': {
                    color: '#ec4899'
                  }
                }}
              />
            </Box>
          </Box>
        </Fade>
      {/* Modern Profile Card */}
        <Slide direction="up" in={true} timeout={1000} style={{ transitionDelay: '600ms' }}>
          <Box
            sx={{
              p: 4,
              mb: 6,
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '32px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              '&:before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #8b5cf6)',
                borderRadius: '32px 32px 0 0',
              }
            }}
          >
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ position: 'relative', display: 'inline-block' }}>
                    <Avatar
                      src={user.avatar}
                      sx={{
                        width: 140,
                        height: 140,
                        background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                        fontSize: '3.5rem',
                        border: '4px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)',
                        position: 'relative',
                        '&:after': {
                          content: '""',
                          position: 'absolute',
                          inset: -2,
                          borderRadius: '50%',
                          background: 'linear-gradient(45deg, #8b5cf6, #ec4899, #8b5cf6)',
                          zIndex: -1,
                          opacity: 0.5,
                          animation: 'rotate 3s linear infinite',
                          '@keyframes rotate': {
                            '0%': { transform: 'rotate(0deg)' },
                            '100%': { transform: 'rotate(360deg)' }
                          }
                        }
                      }}
                    >
                      <Person sx={{ fontSize: '4rem' }} />
                    </Avatar>
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 5,
                        right: 5,
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        border: '3px solid rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: '#fff' }} />
                    </Box>
                  </Box>
                  
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700, 
                      mt: 3, 
                      mb: 1, 
                      color: '#fff',
                      fontSize: { xs: '1.5rem', md: '2rem' }
                    }}
                  >
                    {user.name}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      color: 'rgba(255, 255, 255, 0.7)', 
                      mb: 3,
                      fontSize: '1rem'
                    }}
                  >
                    {user.email}
                  </Typography>
                  
                  <Button
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={handleEditProfile}
                    sx={{
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                      color: '#ffffff',
                      border: 'none',
                      px: 4,
                      py: 1.5,
                      borderRadius: '16px',
                      fontWeight: 600,
                      textTransform: 'none',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 12px 24px rgba(139, 92, 246, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Edit Profile
                  </Button>
                </Box>
              </Grid>

              <Grid item xs={12} md={8}>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                  {[
                    { icon: <Person />, label: 'Full Name', value: user.name || 'Not specified', color: '#8b5cf6' },
                    { icon: <Email />, label: 'Email', value: user.email || 'Not specified', color: '#ec4899' },
                    { icon: <Phone />, label: 'Phone', value: user.phone || 'Not specified', color: '#3b82f6' },
                    { icon: <CalendarToday />, label: 'Member Since', value: user.joinDate || 'Not specified', color: '#10b981' },
                  ].map((item, index) => (
                    <Zoom in={true} timeout={1200} style={{ transitionDelay: `${800 + index * 100}ms` }}>
                      <Box key={index} sx={{ 
                        p: 3,
                        borderRadius: '20px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.05)',
                          transform: 'translateY(-2px)',
                          borderColor: `${item.color}40`,
                        },
                      }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                          <Box sx={{ 
                            color: item.color, 
                            fontSize: '1.8rem',
                            filter: `drop-shadow(0 0 10px ${item.color}60)`
                          }}>
                            {item.icon}
                          </Box>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: 'rgba(255, 255, 255, 0.6)', 
                              fontSize: '0.85rem',
                              fontWeight: 500
                            }}
                          >
                            {item.label}
                          </Typography>
                        </Box>
                        <Typography 
                          variant="body1" 
                          sx={{ 
                            fontWeight: 600,
                            color: '#fff',
                            fontSize: '1rem',
                            pl: 4.5
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </Zoom>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Slide>

      {/* Modern Activity Stats */}
        <Slide direction="up" in={true} timeout={1200} style={{ transitionDelay: '800ms' }}>
          <Box>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 2, 
                  color: '#fff',
                  fontSize: { xs: '2rem', md: '2.5rem' }
                }}
              >
                📈 Activity Statistics
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: '1.1rem'
                }}
              >
                Track your cinema engagement and preferences
              </Typography>
            </Box>
            
            <Grid container spacing={4}>
              {[
                { 
                  icon: <Theaters />, 
                  value: userActivity.moviesWatched, 
                  label: 'Movies Watched', 
                  sublabel: 'Total films viewed',
                  color: '#8b5cf6',
                  bgGradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  delay: 1000
                },
                { 
                  icon: <BookmarkBorder />, 
                  value: userActivity.favorites, 
                  label: 'Favorites', 
                  sublabel: 'Saved movies',
                  color: '#ec4899',
                  bgGradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                  delay: 1100
                },
                { 
                  icon: <History />, 
                  value: userActivity.bookings, 
                  label: 'Bookings', 
                  sublabel: 'Ticket purchases',
                  color: '#3b82f6',
                  bgGradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  delay: 1200
                },
                { 
                  icon: <CalendarToday />, 
                  value: userActivity.daysActive, 
                  label: 'Days Active', 
                  sublabel: 'Platform usage',
                  color: '#10b981',
                  bgGradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  delay: 1300
                },
              ].map((stat, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Zoom in={true} timeout={1400} style={{ transitionDelay: `${stat.delay}ms` }}>
                    <Box
                      sx={{
                        p: 4,
                        borderRadius: '24px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          transform: 'translateY(-12px) scale(1.03)',
                          background: 'rgba(255, 255, 255, 0.04)',
                          borderColor: `${stat.color}30`,
                          boxShadow: `0 30px 60px ${stat.color}25`,
                          '& .stat-icon': {
                            transform: 'scale(1.1) rotate(5deg)',
                          },
                          '& .stat-value': {
                            transform: 'scale(1.05)',
                          }
                        },
                        '&:before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: '3px',
                          background: stat.bgGradient,
                          borderRadius: '24px 24px 0 0',
                        }
                      }}
                    >
                      <Box sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                        <Box 
                          className="stat-icon"
                          sx={{ 
                            color: stat.color, 
                            fontSize: '3.5rem', 
                            mb: 2,
                            filter: `drop-shadow(0 0 20px ${stat.color}60)`,
                            transition: 'all 0.4s ease'
                          }}
                        >
                          {stat.icon}
                        </Box>
                        <Typography 
                          className="stat-value"
                          variant="h2" 
                          sx={{ 
                            fontWeight: 800, 
                            mb: 1, 
                            color: '#fff',
                            fontSize: { xs: '2.5rem', md: '3rem' },
                            background: stat.bgGradient,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            textFillColor: 'transparent',
                            transition: 'all 0.4s ease'
                          }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            color: '#fff',
                            fontWeight: 600,
                            mb: 0.5,
                            fontSize: '1.1rem'
                          }}
                        >
                          {stat.label}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.9rem'
                          }}
                        >
                          {stat.sublabel}
                        </Typography>
                      </Box>
                      
                      {/* Decorative elements */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: -20,
                          right: -20,
                          width: 80,
                          height: 80,
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${stat.color}20 0%, transparent 70%)`,
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: -15,
                          left: -15,
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${stat.color}15 0%, transparent 70%)`,
                        }}
                      />
                    </Box>
                  </Zoom>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Slide>

      
      {/* Account Actions */}
      <Paper
        elevation={8}
        sx={{
          p: 4,
          background: darkMode 
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(51, 65, 85, 0.95) 100%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
          color: darkMode ? '#ffffff' : '#1e293b',
          borderRadius: '24px',
          border: darkMode 
            ? '1px solid rgba(139, 92, 246, 0.3)'
            : '1px solid rgba(139, 92, 246, 0.2)',
          backdropFilter: 'blur(10px)',
          boxShadow: darkMode
            ? '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(139, 92, 246, 0.2)'
            : '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(139, 92, 246, 0.1)',
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Account Management
        </Typography>
        <Divider sx={{ mb: 3, borderColor: 'rgba(139, 92, 246, 0.2)' }} />
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Profile Settings
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                fullWidth
                onClick={handleEditProfile}
                sx={{
                  borderColor: '#8b5cf6',
                  color: '#8b5cf6',
                  background: 'rgba(139, 92, 246, 0.1)',
                  py: 1.5,
                  justifyContent: 'flex-start',
                  '&:hover': {
                    background: 'rgba(139, 92, 246, 0.2)',
                    borderColor: '#7c3aed',
                    transform: 'translateX(4px)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Update Profile Information
              </Button>
              <Button
                variant="outlined"
                startIcon={<Lock />}
                fullWidth
                onClick={() => setPasswordDialogOpen(true)}
                sx={{
                  borderColor: '#8b5cf6',
                  color: '#8b5cf6',
                  background: 'rgba(139, 92, 246, 0.1)',
                  py: 1.5,
                  justifyContent: 'flex-start',
                  '&:hover': {
                    background: 'rgba(139, 92, 246, 0.2)',
                    borderColor: '#7c3aed',
                    transform: 'translateX(4px)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Change Password
              </Button>
              <Button
                variant="outlined"
                startIcon={<Settings />}
                fullWidth
                onClick={handleSettings}
                sx={{
                  borderColor: '#8b5cf6',
                  color: '#8b5cf6',
                  background: 'rgba(139, 92, 246, 0.1)',
                  py: 1.5,
                  justifyContent: 'flex-start',
                  '&:hover': {
                    background: 'rgba(139, 92, 246, 0.2)',
                    borderColor: '#7c3aed',
                    transform: 'translateX(4px)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Account Settings
              </Button>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Quick Access
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button
                variant="outlined"
                component="a"
                href="/favorites"
                startIcon={<BookmarkBorder />}
                fullWidth
                sx={{
                  borderColor: '#8b5cf6',
                  color: '#8b5cf6',
                  background: 'rgba(139, 92, 246, 0.1)',
                  py: 1.5,
                  justifyContent: 'flex-start',
                  '&:hover': {
                    background: 'rgba(139, 92, 246, 0.2)',
                    borderColor: '#7c3aed',
                    transform: 'translateX(4px)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                View Favorites
              </Button>
              <Button
                variant="outlined"
                component="a"
                href="/my-bookings"
                startIcon={<History />}
                fullWidth
                sx={{
                  borderColor: '#8b5cf6',
                  color: '#8b5cf6',
                  background: 'rgba(139, 92, 246, 0.1)',
                  py: 1.5,
                  justifyContent: 'flex-start',
                  '&:hover': {
                    background: 'rgba(139, 92, 246, 0.2)',
                    borderColor: '#7c3aed',
                    transform: 'translateX(4px)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                My Bookings
              </Button>
              <Button
                variant="contained"
                startIcon={<Logout />}
                fullWidth
                onClick={handleLogout}
                sx={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: '#ffffff',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                    transform: 'translateX(4px)',
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)',
                  },
                  py: 1.5,
                  justifyContent: 'flex-start',
                  transition: 'all 0.3s ease',
                }}
              >
                Logout from Account
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Edit Profile Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: darkMode 
              ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.98) 0%, rgba(51, 65, 85, 0.98) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%)',
            color: darkMode ? '#ffffff' : '#1e293b',
            borderRadius: '20px',
            border: darkMode 
              ? '1px solid rgba(139, 92, 246, 0.3)'
              : '1px solid rgba(139, 92, 246, 0.2)',
            backdropFilter: 'blur(10px)',
            boxShadow: darkMode
              ? '0 25px 50px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(139, 92, 246, 0.2)'
              : '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(139, 92, 246, 0.1)',
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          <Edit />
          Edit Profile
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Name"
              value={editForm.name}
              onChange={handleEditFormChange('name')}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
            <TextField
              label="Email"
              type="email"
              value={editForm.email}
              onChange={handleEditFormChange('email')}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
            <TextField
              label="Phone"
              value={editForm.phone}
              onChange={handleEditFormChange('phone')}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
            <TextField
              label="Location"
              value={editForm.location}
              onChange={handleEditFormChange('location')}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setEditDialogOpen(false)}
            startIcon={<Close />}
            sx={{
              borderColor: '#8b5cf6',
              color: '#8b5cf6',
              background: 'rgba(139, 92, 246, 0.1)',
              '&:hover': {
                background: 'rgba(139, 92, 246, 0.2)',
                borderColor: '#7c3aed',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveProfile}
            variant="contained"
            startIcon={<Save />}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#ffffff',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(139, 92, 246, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Change Password Dialog */}
      <Dialog
        open={passwordDialogOpen}
        onClose={() => setPasswordDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: darkMode 
              ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.98) 0%, rgba(51, 65, 85, 0.98) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%)',
            color: darkMode ? '#ffffff' : '#1e293b',
            borderRadius: '20px',
            border: darkMode 
              ? '1px solid rgba(139, 92, 246, 0.3)'
              : '1px solid rgba(139, 92, 246, 0.2)',
            backdropFilter: 'blur(10px)',
            boxShadow: darkMode
              ? '0 25px 50px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(139, 92, 246, 0.2)'
              : '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(139, 92, 246, 0.1)',
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          <Lock />
          Change Password
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              label="Current Password"
              type="password"
              value={passwordForm.currentPassword}
              onChange={handlePasswordFormChange('currentPassword')}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
            <TextField
              label="New Password"
              type="password"
              value={passwordForm.newPassword}
              onChange={handlePasswordFormChange('newPassword')}
              fullWidth
              variant="outlined"
              helperText="Password must be at least 6 characters long"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
            <TextField
              label="Confirm New Password"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordFormChange('confirmPassword')}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: darkMode ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#8b5cf6',
                    borderWidth: '2px',
                  },
                },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setPasswordDialogOpen(false)}
            startIcon={<Close />}
            sx={{
              borderColor: '#8b5cf6',
              color: '#8b5cf6',
              background: 'rgba(139, 92, 246, 0.1)',
              '&:hover': {
                background: 'rgba(139, 92, 246, 0.2)',
                borderColor: '#7c3aed',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleChangePassword}
            variant="contained"
            startIcon={<Save />}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#ffffff',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(139, 92, 246, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Change Password
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{
            background: snackbar.severity === 'error' 
              ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
              : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#ffffff',
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
    </Box>
  );
};

export default Profile;
