import React, { useState, useEffect } from 'react';
import {
  Typography,
  Box,
  Grid,
  Button,
  Alert,
  Paper,
  Chip,
  Divider,
  Fade,
  Zoom,
  Slide,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  EventSeat,
  ArrowBack,
  ArrowForward,
  Theaters,
  LocalActivity,
  CheckCircle,
  Close,
} from '@mui/icons-material';

const SeatSelection = ({ showtime, onSeatsSelected, onBack }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatLayout, setSeatLayout] = useState([]);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  // Generate seat layout (10 rows x 12 seats)
  useEffect(() => {
    const layout = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    
    rows.forEach((row, rowIndex) => {
      const rowSeats = [];
      for (let seatNum = 1; seatNum <= 12; seatNum++) {
        const seatId = `${row}${seatNum}`;
        // Randomly mark some seats as occupied for demo
        const isOccupied = Math.random() > 0.8;
        rowSeats.push({
          id: seatId,
          row,
          number: seatNum,
          isOccupied,
          price: rowIndex < 3 ? 15 : rowIndex < 7 ? 12 : 10, // Premium, regular, economy
        });
      }
      layout.push(rowSeats);
    });
    
    setSeatLayout(layout);
  }, []);

  const handleSeatClick = (seat) => {
    if (seat.isOccupied) return;

    setSelectedSeats((prev) => {
      const isSelected = prev.some((s) => s.id === seat.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((total, seat) => total + seat.price, 0);
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      setConfirmDialogOpen(true);
      return;
    }
    
    onSeatsSelected(selectedSeats, calculateTotal());
  };

  const getSeatColor = (seat) => {
    if (seat.isOccupied) return '#6b7280';
    if (selectedSeats.some((s) => s.id === seat.id)) return '#8b5cf6';
    return '#cbd5e1';
  };

  const getSeatBackground = (seat) => {
    if (seat.isOccupied) return 'rgba(107, 114, 128, 0.3)';
    if (selectedSeats.some((s) => s.id === seat.id)) return 'rgba(139, 92, 246, 0.3)';
    return 'rgba(255, 255, 255, 0.05)';
  };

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
              <EventSeat sx={{ fontSize: '1.8rem', color: '#fff' }} />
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
                Select Your Seats
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255,255,255,0.7)',
                  fontWeight: 500
                }}
              >
                Choose your preferred seats
              </Typography>
            </Box>
          </Box>
        </Box>
      </Fade>

      {/* Simple Info Box */}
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
          <Theaters sx={{ color: '#3b82f6', fontSize: '1.5rem' }} />
          <Typography sx={{ color: 'rgba(255,255,255,0.9)' }}>
            Premium: $15 | Regular: $12 | Economy: $10
          </Typography>
        </Box>
      </Fade>

      {/* Screen */}
      <Zoom in={true} timeout={1000}>
        <Box
          sx={{ 
            p: 3, 
            mb: 4, 
            background: 'rgba(59, 130, 246, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '20px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Theaters sx={{ 
            fontSize: '2rem', 
            color: '#3b82f6',
            mb: 1,
            filter: 'drop-shadow(0 0 12px rgba(59, 130, 246, 0.6))'
          }} />
          <Typography variant="h6" sx={{ 
            fontWeight: 'bold',
            color: '#ffffff',
            textShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
          }}>
            SCREEN
          </Typography>
        </Box>
      </Zoom>

      {/* Seat Layout */}
      <Zoom in={true} timeout={1200}>
        <Box
          sx={{
            mb: 4,
            p: 3,
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            overflowX: 'auto'
          }}
        >
          <Box sx={{ minWidth: '700px' }}>
            {seatLayout.map((row, rowIndex) => (
              <Slide direction="up" in={true} timeout={1400 + rowIndex * 100} key={rowIndex}>
                <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ 
                    width: '40px', 
                    textAlign: 'center', 
                    fontWeight: 'bold',
                    color: '#8b5cf6',
                    fontSize: '1rem'
                  }}>
                    {row[0]?.row}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 1, flex: 1, justifyContent: 'center' }}>
                    {row.map((seat) => (
                      <Box
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        sx={{
                          width: '40px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: seat.isOccupied ? 'not-allowed' : 'pointer',
                          background: getSeatBackground(seat),
                          borderRadius: '12px',
                          border: selectedSeats.some((s) => s.id === seat.id) 
                            ? '2px solid #8b5cf6' 
                            : '1px solid rgba(255, 255, 255, 0.2)',
                          transition: 'all 0.3s ease',
                          '&:hover': !seat.isOccupied && {
                            transform: 'scale(1.15)',
                            background: 'rgba(139, 92, 246, 0.2)',
                            borderColor: '#8b5cf6',
                          },
                        }}
                      >
                        <EventSeat
                          fontSize="medium"
                          sx={{
                            color: getSeatColor(seat),
                            filter: selectedSeats.some((s) => s.id === seat.id) 
                              ? 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.8))' 
                              : 'none'
                          }}
                        />
                        {selectedSeats.some((s) => s.id === seat.id) && (
                          <Box sx={{
                            position: 'absolute',
                            top: '-4px',
                            right: '-4px',
                            width: '16px',
                            height: '16px',
                            background: '#10b981',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px',
                            fontWeight: 'bold',
                            color: '#ffffff'
                          }}>
                            ✓
                          </Box>
                        )}
                      </Box>
                    ))}
                  </Box>
                  
                  <Typography variant="body2" sx={{ 
                    width: '40px', 
                    textAlign: 'center', 
                    fontWeight: 'bold',
                    color: '#8b5cf6',
                    fontSize: '1rem'
                  }}>
                    {row[0]?.row}
                  </Typography>
                </Box>
              </Slide>
            ))}
          </Box>
        </Box>
      </Zoom>

      {/* Simple Legend */}
      <Zoom in={true} timeout={1600}>
        <Box
          sx={{
            mb: 4,
            p: 3,
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px'
          }}
        >
          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ 
                width: '24px', 
                height: '24px', 
                background: 'rgba(255, 255, 255, 0.05)', 
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <EventSeat fontSize="small" sx={{ color: '#cbd5e1' }} />
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>Available</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ 
                width: '24px', 
                height: '24px', 
                background: 'rgba(139, 92, 246, 0.3)', 
                border: '2px solid #8b5cf6',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <EventSeat fontSize="small" sx={{ color: '#8b5cf6' }} />
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>Selected</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ 
                width: '24px', 
                height: '24px', 
                background: 'rgba(107, 114, 128, 0.3)', 
                border: '1px solid rgba(107, 114, 128, 0.4)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <EventSeat fontSize="small" sx={{ color: '#6b7280' }} />
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>Occupied</Typography>
            </Box>
          </Box>
        </Box>
      </Zoom>

      {/* Selected Seats Summary */}
      <Zoom in={true} timeout={1800}>
        <Box
          sx={{
            mb: 4,
            p: 3,
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px'
          }}
        >
          <Typography variant="h6" sx={{ 
            color: '#ffffff', 
            fontWeight: 'bold',
            mb: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <LocalActivity sx={{ color: '#ec4899' }} />
            Selected Seats ({selectedSeats.length})
          </Typography>
          
          {selectedSeats.length === 0 ? (
            <Typography variant="body1" sx={{ 
              color: 'rgba(255,255,255,0.6)',
              textAlign: 'center',
              py: 2
            }}>
              No seats selected. Please select at least one seat to continue.
            </Typography>
          ) : (
            <Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
                {selectedSeats.map((seat) => (
                  <Chip
                    key={seat.id}
                    label={`${seat.id} ($${seat.price})`}
                    size="medium"
                    onDelete={() => handleSeatClick(seat)}
                    sx={{ 
                      background: 'rgba(236, 72, 153, 0.2)',
                      color: '#fff',
                      border: '1px solid rgba(236, 72, 153, 0.3)',
                      fontWeight: 600,
                      '& .MuiChip-deleteIcon': { 
                        color: '#fff',
                        '&:hover': {
                          color: '#f87171',
                        }
                      }
                    }}
                  />
                ))}
              </Box>
              
              <Box sx={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(16, 185, 129, 0.2)'
              }}>
                <Typography variant="body1" sx={{ color: '#ffffff', fontWeight: 500 }}>
                  Total Amount:
                </Typography>
                <Typography variant="h5" sx={{ 
                  color: '#10b981', 
                  fontWeight: 'bold'
                }}>
                  ${calculateTotal()}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Zoom>

      {/* Action Buttons */}
      <Zoom in={true} timeout={2000}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Button
            onClick={onBack}
            startIcon={<ArrowBack />}
            variant="outlined"
            sx={{
              px: 4,
              py: 2,
              color: '#fff',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              fontWeight: 600,
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(255, 255, 255, 0.5)',
              },
            }}
          >
            Back
          </Button>
          
          <Button
            onClick={handleContinue}
            endIcon={<ArrowForward />}
            variant="contained"
            disabled={selectedSeats.length === 0}
            sx={{
              px: 4,
              py: 2,
              background: selectedSeats.length > 0 
                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' 
                : 'rgba(255, 255, 255, 0.1)',
              color: selectedSeats.length > 0 ? '#ffffff' : 'rgba(255,255,255,0.5)',
              borderRadius: '12px',
              fontWeight: 600,
              '&:hover': selectedSeats.length > 0 ? {
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
              } : {},
              '&:disabled': {
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'rgba(255,255,255,0.3)',
              },
            }}
          >
            Continue to Payment
          </Button>
        </Box>
      </Zoom>

      {/* No Seats Selected Dialog */}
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
          <EventSeat sx={{ color: '#fb923c' }} />
          No Seats Selected
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: 'rgba(255,255,255,0.9)' }}>
            Please select at least one seat to continue with your booking.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setConfirmDialogOpen(false)}
            sx={{
              color: '#fff',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)'
              }
            }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SeatSelection;
