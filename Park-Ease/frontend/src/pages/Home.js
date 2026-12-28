import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Grid, Paper, useTheme, useMediaQuery, Button, Rating, Avatar } from '@mui/material';
import { Download, ArrowForward, FormatQuote } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ContactDialog from '../components/ContactDialog';
import GuideDialog from '../components/GuideDialog';
import appDownloadGraphic from '../assets/app-download.svg';

const FeatureCard = ({ graphic, graphicBackground, title, description }) => (
  <Paper
    className="feature-card"
    elevation={0}
    sx={{
      p: 3,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      background: 'rgba(255, 255, 255, 0.9)',
      border: '1px solid rgba(18, 59, 74, 0.1)',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 12px 24px rgba(18, 59, 74, 0.1)',
        backgroundColor: '#FFFFFF',
        '& .feature-graphic': {
          transform: 'scale(1.06) rotate(-2deg)',
        },
      },
    }}
  >
    <Box
      sx={{
        width: '100%',
        height: 148,
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: graphicBackground,
        position: 'relative',
        overflow: 'hidden',
        mb: 2.5,
        '&::before': {
          content: '""',
          position: 'absolute',
          width: 124,
          height: 124,
          top: -40,
          right: -24,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.55)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: 56,
          height: 56,
          bottom: -30,
          left: 18,
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.42)',
        },
      }}
    >
      <Box
        component="img"
        src={graphic}
        alt=""
        aria-hidden="true"
        className="feature-graphic"
        sx={{
          width: 128,
          height: 128,
          objectFit: 'contain',
          zIndex: 1,
          filter: 'drop-shadow(0 8px 10px rgba(18, 59, 74, 0.12))',
          transition: 'transform 220ms ease',
        }}
      />
    </Box>
    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
      {title}
    </Typography>
    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
      {description}
    </Typography>
  </Paper>
);

const ReviewCard = ({ name, rating, comment, avatar }) => (
  <Paper
    className="testimonial-card"
    elevation={0}
    sx={{
      p: 3,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(145deg, #FFFFFF 0%, #F7FBFA 100%)',
      border: '1px solid rgba(18, 59, 74, 0.1)',
      borderRadius: 3,
      transition: 'transform 220ms ease, box-shadow 220ms ease',
      '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 12px 28px rgba(18, 59, 74, 0.1)',
      },
    }}
  >
    <FormatQuote
      aria-hidden="true"
      sx={{
        position: 'absolute',
        top: 14,
        right: 16,
        fontSize: 44,
        color: 'rgba(21, 122, 112, 0.15)',
        transform: 'scaleX(-1)',
      }}
    />
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Avatar
        src={avatar}
        alt=""
        sx={{
          mr: 2,
          width: 56,
          height: 56,
          border: '2px solid #FFFFFF',
          boxShadow: '0 3px 10px rgba(18, 59, 74, 0.16)',
        }}
      />
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{name}</Typography>
        <Rating value={rating} readOnly size="small" />
      </Box>
    </Box>
    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{comment}</Typography>
  </Paper>
);

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { isAuthenticated, getDashboardPath } = useAuth();
  const navigate = useNavigate();
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [guideDialogOpen, setGuideDialogOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate(getDashboardPath());
    }
  }, [isAuthenticated, getDashboardPath, navigate]);

  const features = [
    {
      graphic: '/graphics/booking.svg',
      graphicBackground: 'linear-gradient(145deg, #E5F6F1 0%, #CFEDE5 100%)',
      title: 'Easy Parking Space Booking',
      description: 'Find and book parking spaces in just a few clicks with our intuitive interface.',
    },
    {
      graphic: '/graphics/availability.svg',
      graphicBackground: 'linear-gradient(145deg, #EAF3FF 0%, #D7E8FC 100%)',
      title: 'Real-time Availability',
      description: 'Get instant updates on parking space availability and make quick decisions.',
    },
    {
      graphic: '/graphics/payment-security.svg',
      graphicBackground: 'linear-gradient(145deg, #FFF1E4 0%, #FFE4CE 100%)',
      title: 'Secure Payment Processing',
      description: 'Safe and secure payment methods with multiple options to choose from.',
    },
    {
      graphic: '/graphics/space-management.svg',
      graphicBackground: 'linear-gradient(145deg, #EEF0FF 0%, #DEE3FF 100%)',
      title: 'Parking Space Management',
      description: 'Comprehensive tools for managing and monitoring parking spaces efficiently.',
    },
  ];

  const reviews = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'बहुत बढ़िया ऐप! भीड़-भाड़ वाले इलाकों में तुरंत पार्किंग स्पॉट मिल जाता है।',
      avatar: '/graphics/reviews/review-rajesh.svg',
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      comment: 'Very convenient and user-friendly. Saved me a lot of time during my daily commute!',
      avatar: '/graphics/reviews/review-priya.svg',
    },
    {
      name: 'Amit Patel',
      rating: 5,
      comment: 'The best parking solution I\'ve ever used. Highly recommended for all drivers!',
      avatar: '/graphics/reviews/review-amit.svg',
    },
    {
      name: 'Neha Gupta',
      rating: 4,
      comment: 'मैं इस ऐप से बहुत खुश हूं। पार्किंग की समस्या अब बीते दिनों की बात हो गई है।',
      avatar: '/graphics/reviews/review-neha.svg',
    },
    {
      name: 'Vikram Singh',
      rating: 5,
      comment: 'Excellent service! The real-time availability feature is a game-changer.',
      avatar: '/graphics/reviews/review-vikram.svg',
    },
    {
      name: 'Ananya Reddy',
      rating: 5,
      comment: 'As a working professional, this app has made my life so much easier. Thank you!',
      avatar: '/graphics/reviews/review-ananya.svg',
    }
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #0D171B 0%, #17262C 100%)'
          : 'linear-gradient(135deg, #F3F8F7 0%, #E1F2EE 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: { xs: '80vh', md: '90vh' },
          background: 'linear-gradient(135deg, #123B4A 0%, #35B8A6 100%)',
          color: 'white',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '150px',
            background: theme.palette.mode === 'dark'
              ? 'linear-gradient(to bottom right, transparent 49%, #0D171B 50%)'
              : 'linear-gradient(to bottom right, transparent 49%, #F3F8F7 50%)',
          },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  height: '100%',
                  textAlign: { xs: 'center', md: 'left' },
                  position: 'relative',
                  zIndex: 1,
                  pt: { xs: 4, md: 0 },
                }}
              >
                <Typography
                  variant={isMobile ? 'h2' : 'h1'}
                  component="h1"
                  gutterBottom
                  sx={{
                    fontWeight: 800,
                    mb: 3,
                    color: 'white',
                    lineHeight: 1.2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  Smart Parking Management
                </Typography>
                <Typography
                  variant={isMobile ? 'h5' : 'h4'}
                  component="h2"
                  gutterBottom
                  sx={{ 
                    mb: 4, 
                    color: 'rgba(255, 255, 255, 0.9)',
                    lineHeight: 1.5,
                    fontWeight: 400,
                  }}
                >
                  Find and book parking spaces with ease. Experience seamless parking management with our advanced platform.
                </Typography>
                <Box 
                  sx={{ 
                    display: 'flex', 
                    gap: 3, 
                    justifyContent: { xs: 'center', md: 'flex-start' },
                    flexWrap: 'wrap',
                    mb: { xs: 4, md: 0 },
                  }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/user-register')}
                    sx={{
                      px: 5,
                      py: 2,
                      borderRadius: 3,
                      background: 'white',
                      color: 'primary.main',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.9)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 12px 20px rgba(0,0,0,0.15)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/owner-register')}
                    sx={{
                      px: 5,
                      py: 2,
                      borderRadius: 3,
                      borderWidth: 2,
                      borderColor: 'white',
                      color: 'white',
                      backgroundColor: 'rgba(18, 59, 74, 0.78)',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      '&:hover': {
                        borderColor: 'white',
                        background: 'rgba(18, 59, 74, 0.95)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    List Your Space
                  </Button>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  position: 'relative',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '500px',
                      height: '500px',
                      background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
                      borderRadius: '50%',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src="/hero-image.svg"
                    alt="Smart Parking"
                    sx={{
                      width: '100%',
                      height: 'auto',
                      maxWidth: '500px',
                      display: 'block',
                      margin: '0 auto',
                      filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.2))',
                      animation: 'float 6s ease-in-out infinite',
                      '@keyframes float': {
                        '0%': { transform: 'translateY(0px)' },
                        '50%': { transform: 'translateY(-20px)' },
                        '100%': { transform: 'translateY(0px)' },
                      },
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Why Choose Us Section */}
      <Box sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark' ? '#0D171B' : '#F3F8F7',
      }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            gutterBottom
            sx={{
              mb: 1,
              fontWeight: 700,
              color: 'primary.main',
            }}
          >
            Why Choose Us?
          </Typography>
          <Typography
            variant="body1"
            align="center"
            sx={{ maxWidth: 660, mx: 'auto', mb: 6, color: 'text.secondary' }}
          >
            Find a space faster, park with confidence, and make every trip simpler.
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <FeatureCard {...feature} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Reviews Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(180deg, #0D171B 0%, #142329 100%)'
            : 'linear-gradient(180deg, #F8FCFB 0%, #EAF5F2 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            gutterBottom
            sx={{
              mb: 1,
              fontWeight: 700,
              color: 'primary.main',
            }}
          >
            What Our Users Say
          </Typography>
          <Typography
            variant="body1"
            align="center"
            sx={{ maxWidth: 640, mx: 'auto', mb: 6, color: 'text.secondary' }}
          >
            Real experiences from drivers and parking hosts in the ParkEase community.
          </Typography>
          <Grid container spacing={4}>
            {reviews.map((review, index) => (
              <Grid item xs={12} md={4} key={index}>
                <ReviewCard {...review} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Download App Section */}
      <Box sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark' ? '#0D171B' : '#F3F8F7',
      }}>
        <Container maxWidth="lg">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              background: 'linear-gradient(135deg, #123B4A 0%, #35B8A6 100%)',
              color: 'white',
              borderRadius: 2,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <Grid container alignItems="center" spacing={4}>
              <Grid item xs={12}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      mb: 4,
                    }}
                  >
                    <Box
                      component="img"
                      src={appDownloadGraphic}
                      alt="ParkEase app showing a parking map and booking confirmation"
                      sx={{
                        width: { xs: 190, sm: 220 },
                        height: 160,
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 10px 18px rgba(8, 39, 48, 0.28))',
                      }}
                    />
                  </Box>
                  <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
                    Download Our App
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                    Get the best parking experience on your mobile device. Available for iOS and Android.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button
                      variant="contained"
                      startIcon={<Download />}
                      sx={{
                        background: 'white',
                        color: 'primary.main',
                        px: 5,
                        py: 1.5,
                        borderRadius: 2,
                        fontSize: '1.1rem',
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.9)',
                        },
                      }}
                    >
                      App Store
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<Download />}
                      sx={{
                        background: 'white',
                        color: 'primary.main',
                        px: 5,
                        py: 1.5,
                        borderRadius: 2,
                        fontSize: '1.1rem',
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.9)',
                        },
                      }}
                    >
                      Play Store
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>

      {/* Help Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            gutterBottom
            sx={{
              mb: 1,
              fontWeight: 700,
              color: 'primary.main',
            }}
          >
            Need Help?
          </Typography>
          <Typography
            variant="body1"
            align="center"
            sx={{ maxWidth: 640, mx: 'auto', mb: 6, color: 'text.secondary' }}
          >
            Browse quick answers, talk to our team, or get step-by-step guidance.
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  background: 'white',
                  border: '1px solid rgba(18, 59, 74, 0.1)',
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 24px rgba(18, 59, 74, 0.1)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="/graphics/help-faq.svg"
                  alt=""
                  aria-hidden="true"
                  sx={{ width: 88, height: 88, objectFit: 'contain', mb: 2 }}
                />
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  FAQs
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                  Find answers to common questions about our parking services.
                </Typography>
                <Button
                  variant="contained"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate('/faq')}
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    background: 'white',
                    color: 'primary.main',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.9)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  View FAQs
                </Button>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  background: 'white',
                  border: '1px solid rgba(18, 59, 74, 0.1)',
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 24px rgba(18, 59, 74, 0.1)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="/graphics/help-support.svg"
                  alt=""
                  aria-hidden="true"
                  sx={{ width: 88, height: 88, objectFit: 'contain', mb: 2 }}
                />
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Contact Support
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                  Our support team is available 24/7 to assist you with any issues.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                  <Button
                    variant="contained"
                    onClick={() => setContactDialogOpen(true)}
                    endIcon={<ArrowForward />}
                    sx={{
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      background: 'white',
                      color: 'primary.main',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.9)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Contact Support
                  </Button>
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  background: 'white',
                  border: '1px solid rgba(18, 59, 74, 0.1)',
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 24px rgba(18, 59, 74, 0.1)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="/graphics/help-guides.svg"
                  alt=""
                  aria-hidden="true"
                  sx={{ width: 88, height: 88, objectFit: 'contain', mb: 2 }}
                />
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  User Guides
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                  Learn how to make the most of our parking platform with detailed guides.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                  <Button
                    variant="contained"
                    onClick={() => setGuideDialogOpen(true)}
                    endIcon={<ArrowForward />}
                    sx={{
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      background: 'white',
                      color: 'primary.main',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.9)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    View Guides
                  </Button>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <ContactDialog
        open={contactDialogOpen}
        onClose={() => setContactDialogOpen(false)}
      />
      <GuideDialog
        open={guideDialogOpen}
        onClose={() => setGuideDialogOpen(false)}
      />
    </Box>
  );
};

export default Home; 