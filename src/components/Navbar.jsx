import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Fade,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
  Chip,
  Slide,
} from '@mui/material';
import {
  Link,
  useLocation,
} from 'react-router-dom';
import {
  Menu as MenuIcon,
  Home,
  Movie,
  CalendarToday,
  Article,
  Person,
  BookmarkBorder,
  AccountCircle,
  Logout,
  Settings,
  Edit,
  Search,
} from '@mui/icons-material';
import SearchBar from './SearchBar';

const Navbar = ({ darkMode }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [profileMenuAnchor, setProfileMenuAnchor] = React.useState(null);
  const [currentUser, setCurrentUser] = React.useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
  });

  // Load current user data on component mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setCurrentUser({
        name: userData.name || userData.fullName || 'User',
        email: userData.email || 'user@example.com',
      });
    }
  }, []);

  const isAuthPage =
    location.pathname === '/login' || location.pathname === '/register';

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleProfile = () => {
    handleProfileMenuClose();
    // Navigate to profile
  };

  const handleSettings = () => {
    handleProfileMenuClose();
    // Navigate to settings
  };

  const handleLogout = () => {
    // Clear user session and redirect to login
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('user');
    setCurrentUser({
      name: 'John Doe',
      email: 'john.doe@example.com',
    });
    window.location.href = '/';
    handleProfileMenuClose();
  };

  // Listen for storage changes to update user data
  React.useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setCurrentUser({
          name: userData.name || userData.fullName || 'User',
          email: userData.email || 'user@example.com',
        });
      }
    };

    // Listen for custom storage event
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userUpdated', handleStorageChange);
    };
  }, []);

  return (
    <>
      {/* ================== APP BAR ================== */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          py: 1,
        }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: 2,
          }}
        >
          {/* ================== LOGO ================== */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              '&:hover': {
                transform: 'scale(1.02)',
                transition: 'all 0.3s ease',
              },
            }}
          >
            <Box
              sx={{
                width: 45,
                height: 45,
                borderRadius: '15px',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 2,
                boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)',
              }}
            >
              <Movie sx={{ color: '#fff', fontSize: '1.8rem' }} />
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: '1.5rem',
                color: '#fff',
                letterSpacing: '1px',
                background: 'linear-gradient(135deg, #fff 0%, #e5e7eb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              WORNER IMAX
            </Typography>
          </Box>

          {/* ================== DESKTOP MENU ================== */}
          {!isAuthPage && (
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 2,
              }}
            >
              {[
                { label: 'Home', icon: <Home />, to: '/' },
              ].map((item) => (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.to}
                  startIcon={item.icon}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    textTransform: 'none',
                    fontSize: '1rem',
                    px: 3,
                    py: 1.5,
                    borderRadius: '12px',
                    fontWeight: 500,
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.1)',
                      transform: 'translateY(-2px)',
                      color: '#fff',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {item.label}
                </Button>
              ))}

              {/* SEARCH */}
              <Box sx={{ minWidth: 280, ml: 2 }}>
                <SearchBar darkMode={darkMode} variant="glass" />
              </Box>

              {/* ACTIONS */}
              <Box sx={{ display: 'flex', gap: 2, ml: 2 }}>
                <Button
                  variant="outlined"
                  component={Link}
                  to="/favorites"
                  sx={{
                    color: '#fff',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    textTransform: 'none',
                    borderRadius: '12px',
                    px: 3,
                    py: 1.5,
                    fontWeight: 500,
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderColor: 'rgba(255, 255, 255, 0.5)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Favorites
                </Button>

                <Button
                  variant="outlined"
                  component={Link}
                  to="/my-bookings"
                  startIcon={<BookmarkBorder />}
                  sx={{
                    color: '#fff',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    textTransform: 'none',
                    borderRadius: '12px',
                    px: 3,
                    py: 1.5,
                    fontWeight: 500,
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderColor: 'rgba(255, 255, 255, 0.5)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  My Bookings
                </Button>

                {/* Profile Button with Dropdown */}
                <Box sx={{ position: 'relative' }}>
                  <Button
                    onClick={handleProfileMenuOpen}
                    startIcon={<AccountCircle />}
                    sx={{
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                      color: '#fff',
                      textTransform: 'none',
                      fontWeight: 600,
                      borderRadius: '12px',
                      px: 3,
                      py: 1.5,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 25px rgba(139, 92, 246, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Profile
                  </Button>

                  <Menu
                    anchorEl={profileMenuAnchor}
                    open={Boolean(profileMenuAnchor)}
                    onClose={handleProfileMenuClose}
                    PaperProps={{
                      sx: {
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        mt: 1,
                        minWidth: 240,
                        borderRadius: '16px',
                        '& .MuiMenuItem-root': {
                          color: '#fff',
                          '&:hover': {
                            background: 'rgba(255, 255, 255, 0.1)',
                          },
                        },
                      },
                    }}
                  >
                    {/* User Info Section */}
                    <Box sx={{ px: 3, py: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar
                          sx={{
                            width: 45,
                            height: 45,
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                          }}
                        >
                          <Person />
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#fff' }}>
                            {currentUser.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            {currentUser.email}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

                    {/* Menu Items */}
                    <MenuItem
                      component={Link}
                      to="/profile"
                      onClick={handleProfileMenuClose}
                    >
                      <ListItemIcon>
                        <AccountCircle sx={{ color: '#8b5cf6' }} />
                      </ListItemIcon>
                      <ListItemText sx={{ color: '#fff' }}>My Profile</ListItemText>
                    </MenuItem>

                    <MenuItem onClick={handleSettings}>
                      <ListItemIcon>
                        <Settings sx={{ color: '#3b82f6' }} />
                      </ListItemIcon>
                      <ListItemText sx={{ color: '#fff' }}>Settings</ListItemText>
                    </MenuItem>

                    <MenuItem onClick={handleProfileMenuClose}>
                      <ListItemIcon>
                        <Edit sx={{ color: '#10b981' }} />
                      </ListItemIcon>
                      <ListItemText sx={{ color: '#fff' }}>Edit Profile</ListItemText>
                    </MenuItem>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

                    <MenuItem onClick={handleLogout}>
                      <ListItemIcon>
                        <Logout sx={{ color: '#ef4444' }} />
                      </ListItemIcon>
                      <ListItemText sx={{ color: '#ef4444' }}>
                        Logout
                      </ListItemText>
                    </MenuItem>
                  </Menu>
                </Box>
              </Box>
            </Box>
          )}

          {/* ================== MOBILE BUTTON ================== */}
          {!isAuthPage && (
            <IconButton
              sx={{ 
                display: { xs: 'flex', md: 'none' }, 
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.1)',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.2)',
                }
              }}
              onClick={toggleMobileMenu}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* ================== MOBILE MENU ================== */}
      {!isAuthPage && mobileMenuOpen && (
        <Slide in={mobileMenuOpen} direction="down">
          <Box
            sx={{
              position: 'fixed',
              top: 64,
              left: 0,
              right: 0,
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              zIndex: 1200,
              py: 2,
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', px: 3, gap: 1 }}>
              {[
                { label: 'Home', icon: <Home />, to: '/' },
              ].map((item) => (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.to}
                  startIcon={item.icon}
                  onClick={() => setMobileMenuOpen(false)}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    py: 1.5,
                    px: 2,
                    borderRadius: '12px',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <Box sx={{ py: 2 }}>
                <SearchBar darkMode={darkMode} variant="glass" />
              </Box>

              <Button
                variant="outlined"
                component={Link}
                to="/favorites"
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  py: 1.5,
                  px: 2,
                  borderRadius: '12px',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                  },
                }}
              >
                Favorites
              </Button>

              <Button
                variant="outlined"
                component={Link}
                to="/my-bookings"
                startIcon={<BookmarkBorder />}
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  py: 1.5,
                  px: 2,
                  borderRadius: '12px',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                  },
                }}
              >
                My Bookings
              </Button>

              {/* Mobile Profile Section */}
              <Box sx={{ py: 2 }}>
                <Box sx={{ 
                  px: 3, 
                  py: 2, 
                  background: 'rgba(255, 255, 255, 0.05)', 
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      sx={{
                        width: 45,
                        height: 45,
                        background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                      }}
                    >
                      <Person />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#fff' }}>
                        {currentUser.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                        {currentUser.email}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              <Button
                variant="outlined"
                component={Link}
                to="/profile"
                startIcon={<AccountCircle />}
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  py: 1.5,
                  px: 2,
                  borderRadius: '12px',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                  },
                }}
              >
                My Profile
              </Button>

              <Button
                variant="outlined"
                startIcon={<Settings />}
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleSettings();
                }}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  py: 1.5,
                  px: 2,
                  borderRadius: '12px',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                  },
                }}
              >
                Settings
              </Button>

              <Button
                variant="contained"
                startIcon={<Logout />}
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                sx={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: '#fff',
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  py: 1.5,
                  px: 2,
                  borderRadius: '12px',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                  },
                }}
              >
                Logout
              </Button>
            </Box>
          </Box>
        </Slide>
      )}
    </>
  );
};

export default Navbar;
