import React, {
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import {
  Box,
  Typography,
  Grid,
  CircularProgress,
  Container,
  Paper,
  Fade,
  Chip,
  Divider,
  List,
  Stack,
  ToggleButtonGroup,
  ToggleButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Skeleton,
  IconButton,
  Button,
} from "@mui/material";

import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewListIcon from "@mui/icons-material/ViewList";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

import InfiniteScroll from "react-infinite-scroll-component";
import { motion } from "framer-motion";

import MovieCard from "../components/MovieCard";
import MovieListItem from "../components/MovieListItem";
import { MovieContext } from "../context/MovieContext";
import F1Bg from "../assets/F1.jpg";

const Home = ({ darkMode = true }) => {
  const {
    movies,
    setPage,
    hasMore,
    loading,
    error,
    searchQuery,
  } = useContext(MovieContext);

  /* ------------------ UI STATE ------------------ */
  const [viewMode, setViewMode] = useState("grid");
  const [sortOption, setSortOption] = useState("popularity");
  const [minRating, setMinRating] = useState(0);
  const [language, setLanguage] = useState("all");
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  /* ------------------ RESTORE FILTERS ------------------ */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("movieFilters"));
    if (saved) {
      setViewMode(saved.viewMode);
      setSortOption(saved.sortOption);
      setMinRating(saved.minRating);
      setLanguage(saved.language);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "movieFilters",
      JSON.stringify({ viewMode, sortOption, minRating, language })
    );
  }, [viewMode, sortOption, minRating, language]);

  /* ------------------ SCROLL TO TOP ------------------ */
  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ------------------ DATA PROCESSING ------------------ */
  const processedMovies = useMemo(() => {
    const filtered = movies.filter((m) => {
      const ratingOk = (m.vote_average || 0) >= minRating;
      const langOk =
        language === "all" || m.original_language === language;
      return ratingOk && langOk;
    });

    return filtered.sort((a, b) => {
      if (sortOption === "rating")
        return (b.vote_average || 0) - (a.vote_average || 0);
      if (sortOption === "release")
        return new Date(b.release_date || 0) -
          new Date(a.release_date || 0);
      return (b.popularity || 0) - (a.popularity || 0);
    });
  }, [movies, sortOption, minRating, language]);

  const languages = useMemo(() => {
    return [
      "all",
      ...new Set(movies.map((m) => m.original_language)),
    ].slice(0, 8);
  }, [movies]);

  const featuredMovie = processedMovies[0];
  const featuredMovies = processedMovies.slice(0, 5);

  const fetchMore = () => setPage((p) => p + 1);

  const poster = (path) =>
    path
      ? `https://image.tmdb.org/t/p/w500${path}`
      : "https://via.placeholder.com/500x750";

  /* ------------------ SLIDER CONTROLS ------------------ */
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-play slider
  useEffect(() => {
    if (featuredMovies.length > 1) {
      const timer = setInterval(() => {
        nextSlide();
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [featuredMovies.length, currentSlide]);

  /* ===================================================== */

  return (
    <Box sx={{ minHeight: "100vh", pt: 12, pb: 4, position: 'relative' }}>
     {/* Background Image */}
<Box
  sx={{
    position: "fixed",
    inset: 0,
    backgroundImage: `url(${F1Bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    // filter: "brightness(0.7) contrast(1.1)",
    zIndex: 0,
  }}
/>

{/* Dark Overlay */}
<Box
  sx={{
    position: "fixed",
    inset: 0,
    background:
      "linear-gradient(to bottom, rgba(2,6,23,0.3), rgba(2,6,23,0.85))",
    zIndex: 1,
  }}
/>

      
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
      
        {/* ================= MOVIE SLIDER ================= */}
        {featuredMovies.length > 0 && (
          <Paper
            sx={{
              mb: 6,
              height: { xs: 450, md: 500 },
              borderRadius: 4,
              overflow: "hidden",
              position: "relative",
              background: "#000",
            }}
          >
            {/* Slider Container */}
            <Box sx={{ position: 'relative', height: '100%' }}>
              {featuredMovies.map((movie, index) => (
                <Box
                  key={movie.id}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: currentSlide === index ? 1 : 0,
                    transition: 'opacity 1s ease-in-out',
                    backgroundImage: `
                      linear-gradient(to right, rgba(2,6,23,.95), rgba(2,6,23,.4)),
                      url(https://image.tmdb.org/t/p/original${movie.backdrop_path})
                    `,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      px: { xs: 3, md: 6 },
                    }}
                  >
                    <Box maxWidth={{ xs: '100%', md: 600 }}>
                      <Typography 
                        variant={{ xs: 'h4', md: 'h3' }} 
                        fontWeight="bold"
                        sx={{
                          color: 'white',
                          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                          lineHeight: 1.2
                        }}
                      >
                        {movie.title}
                      </Typography>
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          mt: 2,
                          color: 'white',
                          opacity: 0.9,
                          lineHeight: 1.6,
                          textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
                        }}
                      >
                        {movie.overview?.slice(0, 150)}...
                      </Typography>
                      <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                        <Button
                          variant="contained"
                          size="large"
                          startIcon={<PlayArrowIcon />}
                          sx={{
                            bgcolor: '#e50914',
                            '&:hover': { bgcolor: '#f40612' },
                            px: 3,
                            py: 1.5,
                            fontWeight: 'bold',
                            borderRadius: 2
                          }}
                        >
                          Watch Now
                        </Button>
                        <Button
                          variant="outlined"
                          size="large"
                          sx={{
                            borderColor: 'rgba(255,255,255,0.5)',
                            color: 'white',
                            '&:hover': { 
                              borderColor: 'white',
                              bgcolor: 'rgba(255,255,255,0.1)'
                            },
                            px: 3,
                            py: 1.5,
                            fontWeight: 'bold',
                            borderRadius: 2
                          }}
                        >
                          More Info
                        </Button>
                      </Stack>
                    </Box>
                  </Box>
                </Box>
              ))}

              {/* Navigation Arrows */}
              {featuredMovies.length > 1 && (
                <>
                  <IconButton
                    onClick={prevSlide}
                    sx={{
                      position: 'absolute',
                      left: 20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(0,0,0,0.5)',
                      color: 'white',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                      zIndex: 2
                    }}
                  >
                    <NavigateBeforeIcon />
                  </IconButton>
                  <IconButton
                    onClick={nextSlide}
                    sx={{
                      position: 'absolute',
                      right: 20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(0,0,0,0.5)',
                      color: 'white',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                      zIndex: 2
                    }}
                  >
                    <NavigateNextIcon />
                  </IconButton>
                </>
              )}

              {/* Slide Indicators */}
              {featuredMovies.length > 1 && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: 1,
                    zIndex: 2
                  }}
                >
                  {featuredMovies.map((_, index) => (
                    <Box
                      key={index}
                      onClick={() => goToSlide(index)}
                      sx={{
                        width: currentSlide === index ? 32 : 8,
                        height: 8,
                        bgcolor: currentSlide === index ? 'white' : 'rgba(255,255,255,0.5)',
                        borderRadius: 4,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </Box>
              )}

              {/* Featured Label */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 20,
                  left: 20,
                  zIndex: 2
                }}
              >
                <Chip 
                  label="FEATURED" 
                  color="primary" 
                  sx={{ 
                    fontWeight: 'bold',
                    fontSize: '0.75rem'
                  }} 
                />
              </Box>
            </Box>
          </Paper>
        )}

        {/* ================== MODERN FILTER BAR ================== */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.5, md: 2 },
              mb: 4,
              position: "relative",
              zIndex: 5,
              borderRadius: 4,
              backdropFilter: "blur(20px)",
              background:
                "linear-gradient(135deg, rgba(59, 77, 119, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%)",
              border: "1px solid rgba(255,255,255,0.2)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
              overflow: "hidden",
              "&:before": {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                animation: 'shimmer 3s infinite',
                '@keyframes shimmer': {
                  '0%': { transform: 'translateX(-100%)' },
                  '100%': { transform: 'translateX(100%)' },
                },
              },
            }}
          >
            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                alignItems="center"
                justifyContent="center"
                flexWrap="wrap"
              >
                {/* Sort */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <FormControl size="small" sx={{ minWidth: 150 }}>
                    <InputLabel sx={{ 
                      color: 'white',
                      fontWeight: 500,
                      fontSize: '0.9rem'
                    }}>Sort By</InputLabel>
                    <Select
                      value={sortOption}
                      label="Sort By"
                      onChange={(e) => setSortOption(e.target.value)}
                      sx={{ 
                        borderRadius: 2,
                        color: 'white',
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255,255,255,0.4)',
                          borderWidth: '1px',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255,255,255,0.6)',
                        },
                        '& .MuiSvgIcon-root': {
                          color: 'white',
                          fontSize: '1.1rem',
                        },
                        '& .MuiSelect-select': {
                          color: 'white',
                        },
                      }}
                    >
                      <MenuItem value="popularity">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography>🔥</Typography>
                          <Typography>Popularity</Typography>
                        </Box>
                      </MenuItem>
                      <MenuItem value="rating">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography>⭐</Typography>
                          <Typography>Rating</Typography>
                        </Box>
                      </MenuItem>
                      <MenuItem value="release">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography>📅</Typography>
                          <Typography>Release</Typography>
                        </Box>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </motion.div>

                {/* Language */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <FormControl size="small" sx={{ minWidth: 130 }}>
                    <InputLabel sx={{ 
                      color: 'white',
                      fontWeight: 500,
                      fontSize: '0.9rem'
                    }}>Language</InputLabel>
                    <Select
                      value={language}
                      label="Language"
                      onChange={(e) => setLanguage(e.target.value)}
                      sx={{ 
                        borderRadius: 2,
                        color: 'white',
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255,255,255,0.4)',
                          borderWidth: '1px',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'rgba(255,255,255,0.6)',
                        },
                        '& .MuiSvgIcon-root': {
                          color: 'white',
                          fontSize: '1.1rem',
                        },
                        '& .MuiSelect-select': {
                          color: 'white',
                        },
                      }}
                    >
                      {languages.map((l) => (
                        <MenuItem key={l} value={l}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography>
                              {l === "all" ? "🌍" : "🎬"}
                            </Typography>
                            <Typography>
                              {l === "all" ? "All" : l.toUpperCase()}
                            </Typography>
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </motion.div>

                {/* Rating Slider */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Box width={220} sx={{ position: 'relative' }}>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -8,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ 
                          color: 'white',
                          opacity: 0.9, 
                          fontWeight: 600,
                          fontSize: '0.85rem',
                          background: 'rgba(59, 77, 119, 0.8)',
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 1,
                        }}
                      >
                        ⭐ {minRating}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ 
                          color: 'rgba(255,255,255,0.7)',
                          fontSize: '0.75rem',
                        }}
                      >
                        Rating
                      </Typography>
                    </Box>
                    <Slider
                      value={minRating}
                      min={0}
                      max={10}
                      step={1}
                      onChange={(_, v) => setMinRating(v)}
                      sx={{
                        mt: 1,
                        color: 'white',
                        height: 6,
                        "& .MuiSlider-thumb": {
                          width: 18,
                          height: 18,
                          backgroundColor: 'white',
                          border: '2px solid rgba(59, 77, 119, 0.8)',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                        },
                        "& .MuiSlider-track": {
                          height: 4,
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          border: '1px solid rgba(255,255,255,0.3)',
                        },
                        "& .MuiSlider-rail": {
                          height: 4,
                          backgroundColor: 'rgba(255,255,255,0.1)',
                        },
                      }}
                    />
                  </Box>
                </motion.div>

                {/* View Mode */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={(_, v) => v && setViewMode(v)}
                    sx={{
                      background: "rgba(255,255,255,0.1)",
                      borderRadius: 3,
                      p: 0.5,
                      border: "1px solid rgba(255,255,255,0.2)",
                      "& .MuiToggleButton-root": {
                        border: "none",
                        borderRadius: 2,
                        px: 2,
                        py: 0.8,
                        color: 'white',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        transition: 'all 0.2s ease',
                        "&:hover": {
                          background: 'rgba(255,255,255,0.15)',
                          transform: 'scale(1.05)',
                        }
                      },
                      "& .Mui-selected": {
                        background: "linear-gradient(135deg, rgba(59, 77, 119, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%) !important",
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                        boxShadow: '0 4px 12px rgba(59, 77, 119, 0.4)',
                      },
                    }}
                  >
                    <ToggleButton value="grid">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <ViewModuleIcon sx={{ fontSize: '1.1rem' }} />
                        <Typography sx={{ fontSize: '0.85rem' }}>Grid</Typography>
                      </Box>
                    </ToggleButton>
                    <ToggleButton value="list">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <ViewListIcon sx={{ fontSize: '1.1rem' }} />
                        <Typography sx={{ fontSize: '0.85rem' }}>List</Typography>
                      </Box>
                    </ToggleButton>
                    <ToggleButton value="compact">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <ViewQuiltIcon sx={{ fontSize: '1.1rem' }} />
                        <Typography sx={{ fontSize: '0.85rem' }}>Compact</Typography>
                      </Box>
                    </ToggleButton>
                  </ToggleButtonGroup>
                </motion.div>
              </Stack>
            </Box>
          </Paper>
        </motion.div>


        {/* ================= CONTENT ================= */}
        {error && (
          <Typography color="error" textAlign="center">
            {error}
          </Typography>
        )}

        {loading && movies.length === 0 && (
          <Grid container spacing={3}>
            {Array.from({ length: 8 }).map((_, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Skeleton
                  variant="rectangular"
                  height={420}
                  sx={{ borderRadius: 3 }}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {movies.length > 0 && (
          <InfiniteScroll
            dataLength={movies.length}
            next={fetchMore}
            hasMore={hasMore}
          >
            <motion.div layout>
              {viewMode === "grid" && (
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: 'repeat(2, 1fr)',
                      md: 'repeat(4, 1fr)',
                      lg: 'repeat(4, 1fr)',
                      xl: 'repeat(4, 1fr)'
                    },
                    gap: 1,
                    width: '100%'
                  }}
                >
                  {processedMovies.map((m) => (
                    <Box key={m.id} sx={{ minWidth: 0 }}>
                      <MovieCard movie={m} />
                    </Box>
                  ))}
                </Box>
              )}

              {viewMode === "list" && (
                <List>
                  {processedMovies.map((m) => (
                    <MovieListItem key={m.id} movie={m} />
                  ))}
                </List>
              )}

              {viewMode === "compact" && (
                <Box
                  display="grid"
                  gridTemplateColumns="repeat(auto-fit,minmax(220px,1fr))"
                  gap={3}
                >
                  {processedMovies.map((m) => (
                    <Paper
                      key={m.id}
                      sx={{
                        height: 260,
                        backgroundImage: `
                          linear-gradient(180deg,transparent,rgba(0,0,0,.8)),
                          url(${poster(m.poster_path)})
                        `,
                        backgroundSize: "cover",
                        borderRadius: 3,
                      }}
                    />
                  ))}
                </Box>
              )}
            </motion.div>
          </InfiniteScroll>
        )}
      </Container>

      {/* ================= SCROLL TOP ================= */}
      {showTopBtn && (
        <IconButton
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            bgcolor: "primary.main",
            color: "#fff",
          }}
        >
          <KeyboardArrowUpIcon />
        </IconButton>
      )}
    </Box>
  );
};

export default Home;
