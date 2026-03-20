import React, { useContext } from "react";
import { 
  Grid, 
  Typography, 
  Box, 
  Container, 
  Paper,
  Fade,
  Zoom,
  Slide,
  CircularProgress,
  Chip,
  Divider
} from "@mui/material";
import MovieCard from "../components/MovieCard";
import { MovieContext } from "../context/MovieContext";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HeartBrokenIcon from "@mui/icons-material/HeartBroken";

const Favorites = ({ darkMode }) => {
  // Accessing the 'favorites' array from context
  const { favorites } = useContext(MovieContext);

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
              <FavoriteIcon sx={{ 
                fontSize: '3rem', 
                color: '#f472b6',
                filter: 'drop-shadow(0 0 20px rgba(244, 114, 182, 0.6))'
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
                My Favorite Movies
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <Chip 
                label={`${favorites.length} Movies`}
                icon={<FavoriteIcon />}
                sx={{
                  background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontWeight: 'bold',
                  px: 2,
                  py: 1,
                  fontSize: '0.9rem',
                  '& .MuiChip-icon': {
                    color: '#f472b6'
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
              Your personal collection of beloved movies
            </Typography>
          </Box>
        </Fade>

        {favorites.length === 0 ? (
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
                  background: 'linear-gradient(90deg, #f472b6, #a855f7)',
                  borderRadius: '25px 25px 0 0',
                }
              }}
            >
              <Box sx={{ mb: 3 }}>
                <HeartBrokenIcon sx={{ 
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
                No Favorites Yet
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
                Start adding your favorite movies to build your personal collection! 
                Browse movies and click the heart icon to add them here.
              </Typography>
              
              <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 2,
                flexWrap: 'wrap'
              }}>
                <Chip 
                  label="Browse Movies"
                  sx={{
                    background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    fontWeight: 'bold',
                    px: 3,
                    py: 1.5,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    '&:hover': {
                      background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.3) 0%, rgba(168, 85, 247, 0.3) 100%)',
                    }
                  }}
                />
                <Chip 
                  label="Discover New Films"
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
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)',
                  lg: 'repeat(4, 1fr)',
                  xl: 'repeat(5, 1fr)'
                },
                gap: 3,
                width: '100%'
              }}>
                {favorites.map((movie, index) => (
                  <Zoom in={true} timeout={1200} style={{ transitionDelay: `${800 + index * 100}ms` }}>
                    <Box key={movie.id} sx={{ minWidth: 0 }}>
                      <MovieCard movie={movie} />
                    </Box>
                  </Zoom>
                ))}
              </Box>
            </Box>
          </Slide>
        )}
      </Container>
    </Box>
  );
};

export default Favorites; 
