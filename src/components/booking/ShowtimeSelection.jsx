import React, { useState, useEffect } from 'react';
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Box,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Fade,
  Zoom,
  Slide,
  Container,
  IconButton,
} from '@mui/material';
import {
  CalendarToday,
  AccessTime,
  TheaterComedy,
  AttachMoney,
  LocationOn,
  Star,
  EventSeat,
  Close,
  CheckCircle,
} from '@mui/icons-material';

// Mock showtime data - in a real app, this would come from an API
const generateMockShowtimes = (movie) => {
  const theaters = [
    { id: 1, name: 'AMC Theater Downtown', address: '123 Main St, City' },
    { id: 2, name: 'Cineplex Premium', address: '456 Oak Ave, City' },
    { id: 3, name: 'Star Cinema', address: '789 Pine Rd, City' },
  ];

  const showtimes = [];
  const today = new Date();
  
  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);
    
    theaters.forEach(theater => {
      const times = ['10:00', '13:00', '16:00', '19:00', '22:00'];
      times.forEach(time => {
        showtimes.push({
          id: `${theater.id}-${date.toISOString().split('T')[0]}-${time}`,
          theater,
          date: date.toISOString().split('T')[0],
          time,
          price: Math.floor(Math.random() * 5) + 12, // $12-$16
          availableSeats: Math.floor(Math.random() * 30) + 20, // 20-50 seats
          screenType: Math.random() > 0.5 ? 'Standard' : 'IMAX',
        });
      });
    });
  }
  
  return showtimes;
};

const ShowtimeSelection = ({ movie, onSelectShowtime }) => {
  const [showtimes, setShowtimes] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [pendingShowtime, setPendingShowtime] = useState(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setShowtimes(generateMockShowtimes(movie));
      setLoading(false);
    }, 500);
  }, [movie]);

  const groupedShowtimes = showtimes.reduce((acc, showtime) => {
    if (!acc[showtime.date]) {
      acc[showtime.date] = [];
    }
    acc[showtime.date].push(showtime);
    return acc;
  }, {});

  const uniqueDates = Object.keys(groupedShowtimes).sort();

  const handleShowtimeSelect = (showtime) => {
    if (showtime.availableSeats === 0) return;
    
    setPendingShowtime(showtime);
    setConfirmDialogOpen(true);
  };

  const handleConfirmSelection = () => {
    setSelectedShowtime(pendingShowtime);
    setConfirmDialogOpen(false);
    onSelectShowtime(pendingShowtime);
  };

  const getSeatsColor = (availableSeats) => {
    if (availableSeats > 20) return '#10b981';
    if (availableSeats > 10) return '#fb923c';
    return '#ef4444';
  };

  const getSeatsText = (availableSeats) => {
    if (availableSeats > 20) return 'Available';
    if (availableSeats > 10) return 'Few Left';
    return 'Almost Full';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Box sx={{ 
            width: 60, 
            height: 60, 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
            animation: 'pulse 2s infinite'
          }}>
            <CalendarToday sx={{ fontSize: '2rem', color: '#fff' }} />
          </Box>
          <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>Loading showtimes...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Container maxWidth="xl">
      {/* Modern Header */}
      <Fade in={true} timeout={600}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Box sx={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: 2,
            p: 3,
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '25px',
            mb: 3
          }}>
            <Box sx={{
              width: 50,
              height: 50,
              borderRadius: '15px',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3)'
            }}>
              <CalendarToday sx={{ fontSize: '1.8rem', color: '#fff' }} />
            </Box>
            <Box sx={{ textAlign: 'left' }}>
              <Typography 
                variant="h4" 
                fontWeight="700" 
                sx={{ 
                  color: '#fff',
                  fontSize: { xs: '1.5rem', md: '2rem' }
                }}
              >
                Select Showtime
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255,255,255,0.7)',
                  fontWeight: 500
                }}
              >
                Choose your preferred date and time
              </Typography>
            </Box>
          </Box>
        </Box>
      </Fade>

      {/* Simple Info Alert */}
      <Fade in={true} timeout={800}>
        <Box sx={{ 
          p: 3,
          background: 'rgba(59, 130, 246, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: '20px',
          mb: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}>
          <AccessTime sx={{ color: '#3b82f6', fontSize: '1.5rem' }} />
          <Typography sx={{ color: 'rgba(255,255,255,0.9)' }}>
            Select a showtime to continue with seat selection
          </Typography>
        </Box>
      </Fade>

      {/* Showtime Cards by Date */}
      {uniqueDates.map((date, dateIndex) => (
        <Slide direction="up" in={true} timeout={1000 + dateIndex * 200} key={date}>
          <Box sx={{ mb: 4 }}>
            {/* Date Header */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              mb: 3,
              p: 2,
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '15px'
            }}>
              <CalendarToday sx={{ 
                color: '#8b5cf6', 
                fontSize: '1.5rem',
                filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.6))'
              }} />
              <Typography 
                variant="h5" 
                sx={{ 
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: { xs: '1.2rem', md: '1.4rem' }
                }}
              >
                {new Date(date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
              </Typography>
            </Box>
            
            {/* Showtime Grid */}
            <Grid container spacing={3}>
              {groupedShowtimes[date].map((showtime, index) => (
                <Grid item xs={12} sm={6} md={4} key={showtime.id}>
                  <Zoom in={true} timeout={1200 + dateIndex * 200 + index * 100}>
                    <Box
                      sx={{
                        cursor: showtime.availableSeats > 0 ? 'pointer' : 'not-allowed',
                        opacity: showtime.availableSeats > 0 ? 1 : 0.5,
                        p: 3,
                        background: 'rgba(255, 255, 255, 0.03)',
                        backdropFilter: 'blur(20px)',
                        border: showtime.availableSeats > 0 
                          ? '1px solid rgba(255, 255, 255, 0.1)' 
                          : '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '20px',
                        transition: 'all 0.3s ease',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        '&:hover': showtime.availableSeats > 0 ? {
                          background: 'rgba(255, 255, 255, 0.05)',
                          transform: 'translateY(-4px)',
                          borderColor: 'rgba(139, 92, 246, 0.3)',
                          boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)',
                        } : {},
                      }}
                      onClick={() => handleShowtimeSelect(showtime)}
                    >
                      {/* Theater Name */}
                      <Box sx={{ mb: 2 }}>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            color: '#fff',
                            fontWeight: 600,
                            mb: 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                          }}
                        >
                          <TheaterComedy sx={{ color: '#ec4899', fontSize: '1.2rem' }} />
                          {showtime.theater.name}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: 'rgba(255,255,255,0.6)',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5
                          }}
                        >
                          <LocationOn sx={{ fontSize: '0.8rem' }} />
                          {showtime.theater.address}
                        </Typography>
                      </Box>
                      
                      {/* Showtime Details */}
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1 }}>
                        {/* Time and Screen */}
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                          <Chip
                            icon={<AccessTime sx={{ fontSize: '0.9rem' }} />}
                            label={showtime.time}
                            size="small"
                            sx={{
                              background: 'rgba(59, 130, 246, 0.2)',
                              color: '#fff',
                              border: '1px solid rgba(59, 130, 246, 0.3)',
                              fontWeight: 500,
                              '& .MuiChip-icon': {
                                color: '#3b82f6'
                              }
                            }}
                          />
                          <Chip
                            icon={<Star sx={{ fontSize: '0.9rem' }} />}
                            label={showtime.screenType}
                            size="small"
                            sx={{
                              background: showtime.screenType === 'IMAX' 
                                ? 'rgba(251, 146, 60, 0.2)' 
                                : 'rgba(16, 185, 129, 0.2)',
                              color: '#fff',
                              border: showtime.screenType === 'IMAX' 
                                ? '1px solid rgba(251, 146, 60, 0.3)' 
                                : '1px solid rgba(16, 185, 129, 0.3)',
                              fontWeight: 500,
                              '& .MuiChip-icon': {
                                color: showtime.screenType === 'IMAX' ? '#fb923c' : '#10b981'
                              }
                            }}
                          />
                        </Box>
                        
                        {/* Price */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <AttachMoney sx={{ color: '#10b981', fontSize: '1rem' }} />
                          <Typography 
                            variant="h6" 
                            sx={{ 
                              color: '#fff',
                              fontWeight: 700
                            }}
                          >
                            {showtime.price}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: 'rgba(255,255,255,0.6)'
                            }}
                          >
                            per ticket
                          </Typography>
                        </Box>
                      </Box>
                      
                      {/* Seats Status */}
                      <Box sx={{ mt: 2 }}>
                        <Chip
                          icon={<EventSeat sx={{ fontSize: '0.9rem' }} />}
                          label={`${getSeatsText(showtime.availableSeats)} (${showtime.availableSeats} seats)`}
                          size="small"
                          sx={{
                            width: '100%',
                            background: `${getSeatsColor(showtime.availableSeats)}20`,
                            color: getSeatsColor(showtime.availableSeats),
                            border: `1px solid ${getSeatsColor(showtime.availableSeats)}40`,
                            fontWeight: 600,
                            '& .MuiChip-icon': {
                              color: getSeatsColor(showtime.availableSeats)
                            }
                          }}
                        />
                      </Box>
                    </Box>
                  </Zoom>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Slide>
      ))}
      
      {/* No Showtimes */}
      {showtimes.length === 0 && (
        <Zoom in={true} timeout={1400}>
          <Box sx={{ 
            p: 4,
            textAlign: 'center',
            background: 'rgba(251, 146, 60, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(251, 146, 60, 0.2)',
            borderRadius: '25px'
          }}>
            <TheaterComedy sx={{ 
              fontSize: '3rem', 
              color: '#fb923c',
              mb: 2
            }} />
            <Typography sx={{ color: '#fff', fontSize: '1.1rem' }}>
              No showtimes available for this movie
            </Typography>
          </Box>
        </Zoom>
      )}

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '25px',
          }
        }}
      >
        <DialogTitle sx={{ 
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}>
          <CheckCircle sx={{ color: '#10b981' }} />
          Confirm Showtime Selection
        </DialogTitle>
        <DialogContent>
          {pendingShowtime && (
            <Box sx={{ color: 'rgba(255,255,255,0.9)' }}>
              <Typography sx={{ mb: 2 }}>
                You've selected:
              </Typography>
              <Box sx={{ 
                p: 2,
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '15px',
                display: 'flex',
                flexDirection: 'column',
                gap: 1
              }}>
                <Typography><strong>Theater:</strong> {pendingShowtime.theater.name}</Typography>
                <Typography><strong>Date:</strong> {new Date(pendingShowtime.date).toLocaleDateString()}</Typography>
                <Typography><strong>Time:</strong> {pendingShowtime.time}</Typography>
                <Typography><strong>Screen:</strong> {pendingShowtime.screenType}</Typography>
                <Typography><strong>Price:</strong> ${pendingShowtime.price} per ticket</Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setConfirmDialogOpen(false)}
            sx={{
              color: 'rgba(255,255,255,0.7)',
              borderColor: 'rgba(255,255,255,0.3)',
              '&:hover': {
                background: 'rgba(255,255,255,0.05)'
              }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmSelection}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)'
              }
            }}
          >
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ShowtimeSelection;
