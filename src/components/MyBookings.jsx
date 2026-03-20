import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Avatar,
  Chip,
  Divider,
  IconButton,
  Collapse,
  Button,
  Stack,
  Paper,
  Modal,
  Backdrop,
  Fade,
  Container,
  Zoom,
  Slide,
  CircularProgress,
} from "@mui/material";
import {
  Event,
  AccessTime,
  LocationOn,
  ConfirmationNumber,
  ExpandMore,
  ExpandLess,
  Chair,
  Theaters,
  Receipt,
  LocalMovies,
  Cancel,
  Print,
} from "@mui/icons-material";

const MyBookings = ({ darkMode }) => {
  const [bookings, setBookings] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("userBookings");
      if (!stored) return;

      const parsed = JSON.parse(stored);

      const formatted = parsed.map((booking, index) => ({
        id:
          booking?.paymentInfo?.transactionId ||
          `BK-${Date.now()}-${index}`,
        movieTitle: booking?.movie?.title || "Unknown Movie",
        poster: booking?.movie?.poster_path
          ? `https://image.tmdb.org/t/p/w500${booking.movie.poster_path}`
          : "/F1.jpg",
        date:
          booking?.showtime?.date ||
          new Date().toISOString().split("T")[0],
        time: booking?.showtime?.time || "7:30 PM",
        screen: booking?.showtime?.screen || "Screen 1",
        seats:
          booking?.seats?.map((seat) =>
            typeof seat === "object" ? seat.id : seat
          ) || [],
        amount: booking?.totalPrice || 0,
        status: booking?.status || "Confirmed",
        bookedOn: booking?.bookingDate
          ? new Date(booking.bookingDate).toLocaleDateString()
          : new Date().toLocaleDateString(),
      }));

      setBookings(formatted);
    } catch (err) {
      console.error("Booking load error:", err);
    }
  }, []);

  const toggleExpand = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const cancelBooking = (id) => {
    if (!window.confirm("Cancel this booking?")) return;

    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: "Cancelled" } : b
    );

    setBookings(updated);

    localStorage.setItem("userBookings", JSON.stringify(updated));
  };

  const getStatusColor = (status) => {
    if (status === "Cancelled") return "error";
    if (status === "Pending") return "warning";
    return "success";
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      pt: 12, 
      pb: 4, 
      position: 'relative',
      background: darkMode 
        ? 'radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
        : 'radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          top: '10%',
          left: '-10%',
          animation: 'float 6s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' }
          }
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
          top: '60%',
          right: '-5%',
          animation: 'float 8s ease-in-out infinite reverse',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Enhanced Header */}
        <Fade in={true} timeout={600}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 3 }}>
              <Theaters sx={{ 
                fontSize: '3rem', 
                color: '#a855f7',
                filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.6))'
              }} />
              <Typography 
                variant="h2" 
                fontWeight="bold" 
                sx={{ 
                  background: 'linear-gradient(135deg, #fff 0%, #e5e7eb 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textFillColor: 'transparent',
                  letterSpacing: 2,
                  textShadow: '0 4px 8px rgba(0,0,0,0.3)',
                  fontSize: { xs: '2rem', md: '3rem' }
                }}
              >
                My Booking History
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <Chip 
                label={`${bookings.length} Bookings`}
                icon={<Receipt />}
                sx={{
                  background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontWeight: 'bold',
                  px: 2,
                  py: 1,
                  fontSize: '0.9rem',
                  '& .MuiChip-icon': {
                    color: '#a855f7'
                  }
                }}
              />
              <Divider sx={{ 
                width: 100, 
                borderColor: 'rgba(255, 255, 255, 0.3)',
                borderWidth: 1
              }} />
            </Box>
            
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'rgba(255,255,255,0.8)',
                fontWeight: 500,
                mt: 3,
                fontSize: { xs: '1rem', md: '1.2rem' }
              }}
            >
              Your cinema booking records and tickets
            </Typography>
          </Box>
        </Fade>

        {/* EMPTY STATE */}
        {bookings.length === 0 ? (
          <Zoom in={true} timeout={800} style={{ transitionDelay: '400ms' }}>
            <Paper
              elevation={16}
              sx={{
                p: 6,
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '25px',
                position: 'relative',
                overflow: 'hidden',
                '&:before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, #a855f7, #3b82f6)',
                  borderRadius: '25px 25px 0 0',
                }
              }}
            >
              <Box sx={{ mb: 3 }}>
                <Receipt sx={{ 
                  fontSize: '4rem', 
                  color: 'rgba(255, 255, 255, 0.6)',
                  mb: 2
                }} />
              </Box>
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                sx={{ 
                  mb: 3,
                  color: '#fff',
                  fontSize: { xs: '1.8rem', md: '2.5rem' }
                }}
              >
                No Bookings Yet
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '1.1rem',
                  maxWidth: 600,
                  mx: 'auto',
                  lineHeight: 1.8,
                  mb: 4
                }}
              >
                Start exploring movies and book your first show! 
                Your booking history will appear here once you make your first reservation.
              </Typography>
              
              <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 2,
                flexWrap: 'wrap'
              }}>
                <Chip 
                  label="Browse Movies"
                  icon={<LocalMovies />}
                  sx={{
                    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    fontWeight: 'bold',
                    px: 3,
                    py: 1.5,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    '&:hover': {
                      background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.3) 0%, rgba(59, 130, 246, 0.3) 100%)',
                    }
                  }}
                />
                <Chip 
                  label="Book Now"
                  icon={<Theaters />}
                  sx={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    fontWeight: 'bold',
                    px: 3,
                    py: 1.5,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.15)',
                    }
                  }}
                />
              </Box>
            </Paper>
          </Zoom>
        ) : (
          <Slide direction="up" in={true} timeout={1000} style={{ transitionDelay: '600ms' }}>
            <Box>
              {bookings.map((b, index) => (
                <Zoom in={true} timeout={1200} style={{ transitionDelay: `${800 + index * 100}ms` }}>
                  <Paper
                    key={b.id}
                    elevation={16}
                    sx={{
                      mb: 4,
                      p: 4,
                      background: 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '25px',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px) scale(1.01)',
                        boxShadow: '0 25px 50px rgba(168, 85, 247, 0.2)',
                        '&:before': {
                          background: 'linear-gradient(90deg, #a855f7, #3b82f6)',
                        }
                      },
                      '&:before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: b.status === 'Cancelled' 
                          ? 'linear-gradient(90deg, #ef4444, #dc2626)'
                          : 'linear-gradient(90deg, #10b981, #059669)',
                        borderRadius: '25px 25px 0 0',
                        transition: 'all 0.3s ease',
                      }
                    }}
                  >
              <Grid container spacing={3} alignItems="center">
                      {/* Poster */}
                      <Grid item>
                        <Avatar
                          variant="rounded"
                          src={b.poster}
                          sx={{
                            width: 110,
                            height: 150,
                            borderRadius: '12px',
                            border: '2px solid rgba(255, 255, 255, 0.2)',
                            boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                          }}
                        />
                      </Grid>

                      {/* Info */}
                      <Grid item xs>
                        <Typography 
                          variant="h6" 
                          fontWeight="bold"
                          sx={{ 
                            color: '#fff',
                            fontSize: { xs: '1.1rem', md: '1.3rem' },
                            mb: 1
                          }}
                        >
                          {b.movieTitle}
                        </Typography>

                        <Stack direction="row" spacing={2} mt={1} flexWrap="wrap">
                          <Info icon={<ConfirmationNumber />} text={b.id} />
                          <Info icon={<Event />} text={b.date} />
                          <Info icon={<AccessTime />} text={b.time} />
                          <Info icon={<LocationOn />} text={b.screen} />
                        </Stack>
                      </Grid>

                      {/* Right Side */}
                      <Grid item textAlign="right">
                        <Chip
                          label={b.status}
                          color={getStatusColor(b.status)}
                          size="small"
                          sx={{
                            fontWeight: 'bold',
                            px: 2,
                            py: 0.5,
                            borderRadius: '12px'
                          }}
                        />

                        <Typography 
                          fontWeight="bold" 
                          mt={1}
                          sx={{ 
                            color: '#fff',
                            fontSize: { xs: '1.1rem', md: '1.3rem' }
                          }}
                        >
                          ₹{b.amount}
                        </Typography>

                        <IconButton 
                          onClick={() => toggleExpand(b.id)}
                          sx={{
                            color: 'rgba(255, 255, 255, 0.8)',
                            '&:hover': {
                              color: '#fff',
                              background: 'rgba(255, 255, 255, 0.1)'
                            }
                          }}
                        >
                          {openId === b.id ? (
                            <ExpandLess />
                          ) : (
                            <ExpandMore />
                          )}
                        </IconButton>
                      </Grid>
                    </Grid>

                    {/* EXPAND SECTION */}
                    <Collapse in={openId === b.id} timeout="auto">
                      <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            Seats:{" "}
                            <b style={{ color: '#fff' }}>
                              {b.seats.length
                                ? b.seats.join(", ")
                                : "N/A"}
                            </b>
                          </Typography>
                          <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)', mt: 1 }}>
                            Booked on: <b style={{ color: '#fff' }}>{b.bookedOn}</b>
                          </Typography>
                        </Grid>

                        <Grid
                          item
                          xs={12}
                          md={6}
                          display="flex"
                          justifyContent="flex-end"
                          gap={2}
                        >
                          <Button
                            variant="outlined"
                            startIcon={<Receipt />}
                            onClick={() => {
                              setSelectedBooking(b);
                              setTicketModalOpen(true);
                            }}
                            sx={{
                              borderColor: 'rgba(255, 255, 255, 0.3)',
                              color: '#fff',
                              '&:hover': {
                                borderColor: 'rgba(255, 255, 255, 0.5)',
                                background: 'rgba(255, 255, 255, 0.05)'
                              }
                            }}
                          >
                            View Ticket
                          </Button>

                          {b.status !== "Cancelled" && (
                            <Button
                              variant="contained"
                              startIcon={<Cancel />}
                              color="error"
                              onClick={() =>
                                cancelBooking(b.id)
                              }
                              sx={{
                                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                '&:hover': {
                                  background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
                                }
                              }}
                            >
                              Cancel
                            </Button>
                          )}
                        </Grid>
                      </Grid>
                    </Collapse>
                  </Paper>
                </Zoom>
              ))}
            </Box>
          </Slide>
        )}
      </Container>

      {/* MODAL */}
      <Modal
        open={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={ticketModalOpen}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: '90%', sm: 450 },
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '25px',
              p: 4,
              boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
              outline: 'none',
              '&:before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #a855f7, #3b82f6)',
                borderRadius: '25px 25px 0 0',
              }
            }}
          >
            {selectedBooking && (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Receipt sx={{ 
                    fontSize: '2rem', 
                    color: '#a855f7',
                    filter: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.6))'
                  }} />
                  <Typography variant="h5" fontWeight="bold" sx={{ color: '#fff' }}>
                    🎬 Ticket Details
                  </Typography>
                </Box>

                <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Movie: <b style={{ color: '#fff' }}>{selectedBooking.movieTitle}</b>
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Date:{" "}
                    <b style={{ color: '#fff' }}>
                      {selectedBooking.date} at{" "}
                      {selectedBooking.time}
                    </b>
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Screen: <b style={{ color: '#fff' }}>{selectedBooking.screen}</b>
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Seats:{" "}
                    <b style={{ color: '#fff' }}>
                      {selectedBooking.seats.join(", ")}
                    </b>
                  </Typography>
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Total Paid: <b style={{ color: '#fff' }}>₹{selectedBooking.amount}</b>
                  </Typography>
                </Box>

                <Box mt={3} display="flex" gap={2}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() =>
                      setTicketModalOpen(false)
                    }
                    sx={{
                      background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #9333ea 0%, #2563eb 100%)'
                      }
                    }}
                  >
                    Close
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Print />}
                    onClick={() => window.print()}
                    sx={{
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      color: '#fff',
                      '&:hover': {
                        borderColor: 'rgba(255, 255, 255, 0.5)',
                        background: 'rgba(255, 255, 255, 0.05)'
                      }
                    }}
                  >
                    Print
                  </Button>
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
};

const Info = ({ icon, text }) => (
  <Box display="flex" alignItems="center" gap={0.5}>
    {icon}
    <Typography variant="body2">{text}</Typography>
  </Box>
);

export default MyBookings;
