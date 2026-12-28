import React, { useState, useEffect, useCallback } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ButtonBase,
} from '@mui/material';
import { 
  AccountCircle, 
  Home, 
  ArrowDropDown, 
  Menu as MenuIcon,
  DirectionsCar,
  Person,
  Warning,
  LocalParking,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { userData, isAuthenticated, isOwner, isUser, logout, getDashboardPath } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [userAnchorEl, setUserAnchorEl] = useState(null);
  const [ownerAnchorEl, setOwnerAnchorEl] = useState(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [backDialogOpen, setBackDialogOpen] = useState(false);

  const handleUserMenu = (event) => {
    setUserAnchorEl(event.currentTarget);
  };

  const handleOwnerMenu = (event) => {
    setOwnerAnchorEl(event.currentTarget);
  };

  const handleProfileMenu = (event) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setUserAnchorEl(null);
    setOwnerAnchorEl(null);
    setProfileAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    setMobileMenuOpen(false);
    setLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = () => {
    try {
      if (logout()) {
        setLogoutDialogOpen(false);
        navigate('/');
      }
    } catch (error) {
      console.error('Logout confirmation error:', error);
      setLogoutDialogOpen(false);
    }
  };

  const handleLogoutCancel = () => {
    setLogoutDialogOpen(false);
  };

  const handleHome = () => {
    setMobileMenuOpen(false);
    if (isAuthenticated()) {
      navigate(getDashboardPath());
    } else {
      navigate('/');
    }
  };

  const navigateFromMobileMenu = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  const handleBack = useCallback((e) => {
    if (isAuthenticated()) {
      e.preventDefault();
      setBackDialogOpen(true);
    } else {
      window.history.back();
    }
  }, [isAuthenticated]);

  const handleBackConfirm = () => {
    try {
      logout();
      setBackDialogOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Back navigation error:', error);
      setBackDialogOpen(false);
    }
  };

  const handleBackCancel = () => {
    setBackDialogOpen(false);
    window.history.pushState(null, '', window.location.href);
  };

  useEffect(() => {
    const isUserAuthenticated = isAuthenticated();
    if (isUserAuthenticated) {
      window.history.pushState(null, '', window.location.href);
      window.addEventListener('popstate', handleBack);
    }
    return () => {
      if (isUserAuthenticated) {
        window.removeEventListener('popstate', handleBack);
        setLogoutDialogOpen(false);
        setBackDialogOpen(false);
      }
    };
  }, [handleBack, isAuthenticated]);

  const renderLogoutDialog = () => (
    <Dialog
      open={logoutDialogOpen}
      onClose={handleLogoutCancel}
      PaperProps={{
        sx: {
          borderRadius: 2,
          minWidth: 300,
          maxWidth: '90%',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Warning color="warning" />
        Confirm Logout
      </DialogTitle>
      <DialogContent>
        Are you sure you want to logout?
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button 
          onClick={handleLogoutCancel} 
          color="primary"
          variant="outlined"
          sx={{ mr: 1 }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleLogoutConfirm} 
          color="error" 
          variant="contained"
          autoFocus
        >
          Logout
        </Button>
      </DialogActions>
    </Dialog>
  );

  const renderBackDialog = () => (
    <Dialog
      open={backDialogOpen}
      onClose={handleBackCancel}
      PaperProps={{
        sx: {
          borderRadius: 2,
          minWidth: 300,
          maxWidth: '90%',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Warning color="warning" />
        Leave Page?
      </DialogTitle>
      <DialogContent>
        Are you sure you want to leave? You will be logged out.
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button 
          onClick={handleBackCancel} 
          color="primary"
          variant="outlined"
          sx={{ mr: 1 }}
        >
          Stay
        </Button>
        <Button 
          onClick={handleBackConfirm} 
          color="error" 
          variant="contained"
          autoFocus
        >
          Leave
        </Button>
      </DialogActions>
    </Dialog>
  );

  const renderMobileMenu = () => (
    <Drawer
      anchor="right"
      open={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
      PaperProps={{
        id: 'mobile-navigation',
        'aria-label': 'Mobile navigation',
        sx: {
          width: { xs: 'min(320px, 88vw)', sm: 340 },
          background: 'linear-gradient(155deg, #102B34 0%, #123B4A 58%, #174A53 100%)',
          color: 'white',
        },
      }}
    >
      <Box sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2.5 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              display: 'grid',
              placeItems: 'center',
              borderRadius: 2,
              color: '#102B34',
              background: 'linear-gradient(145deg, #7DE0CC, #35B8A6)',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.18)',
            }}
          >
            <LocalParking />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, letterSpacing: '0.04em', lineHeight: 1.2 }}>
              PARKEASE
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.68)' }}>
              Parking made simpler
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          {userData?.profilePicture ? (
            <Avatar 
              src={userData.profilePicture} 
              alt={userData.name}
              sx={{
                width: 40,
                height: 40,
                border: '2px solid rgba(255, 255, 255, 0.5)',
                mr: 2,
              }}
            />
          ) : (
            <AccountCircle sx={{ fontSize: 40, mr: 2 }} />
          )}
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {userData?.name || userData?.email || 'Guest'}
            </Typography>
            {isAuthenticated() && (
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                {isOwner() ? 'Owner' : isUser() ? 'User' : ''}
              </Typography>
            )}
          </Box>
        </Box>
        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mb: 2 }} />
        <List>
          <ListItem 
            button 
            onClick={handleHome}
            sx={{
              borderRadius: 2,
              mb: 0.75,
              backgroundColor: location.pathname === '/' || location.pathname.includes('/dashboard')
                ? 'rgba(125, 224, 204, 0.16)'
                : 'transparent',
              '&:hover': {
                backgroundColor: 'rgba(125, 224, 204, 0.12)',
              },
            }}
          >
            <ListItemIcon>
              <Home sx={{ color: 'white' }} />
            </ListItemIcon>
            <ListItemText primary={isAuthenticated() ? (isOwner() ? 'Owner Dashboard' : 'User Dashboard') : 'Home'} />
          </ListItem>
          
          {!isAuthenticated() && (
            <>
              <ListItem 
                button 
                onClick={() => navigateFromMobileMenu('/user-login')}
                sx={{
                  borderRadius: 2,
                  mb: 0.75,
                  backgroundColor: location.pathname.startsWith('/user-')
                    ? 'rgba(125, 224, 204, 0.16)'
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(125, 224, 204, 0.12)',
                  },
                }}
              >
                <ListItemIcon>
                  <Person sx={{ color: 'white' }} />
                </ListItemIcon>
                <ListItemText primary="User Login" />
              </ListItem>
              <ListItem 
                button 
                onClick={() => navigateFromMobileMenu('/owner-login')}
                sx={{
                  borderRadius: 2,
                  mb: 0.75,
                  backgroundColor: location.pathname.startsWith('/owner-')
                    ? 'rgba(125, 224, 204, 0.16)'
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(125, 224, 204, 0.12)',
                  },
                }}
              >
                <ListItemIcon>
                  <DirectionsCar sx={{ color: 'white' }} />
                </ListItemIcon>
                <ListItemText primary="Owner Login" />
              </ListItem>
            </>
          )}
          
          {isAuthenticated() && (
            <ListItem 
              button 
              onClick={handleLogout}
              sx={{
                borderRadius: 2,
                color: 'error.light',
                '&:hover': {
                  backgroundColor: 'rgba(211, 47, 47, 0.1)',
                },
              }}
            >
              <ListItemText primary="Logout" />
            </ListItem>
          )}
        </List>
      </Box>
    </Drawer>
  );

  const renderDesktopMenu = () => {
    if (isAuthenticated()) {
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Home />}
            onClick={handleHome}
            sx={{
              color: 'white',
              borderColor: 'rgba(125, 224, 204, 0.48)',
              backgroundColor: 'rgba(125, 224, 204, 0.16)',
              cursor: 'pointer',
              '&:hover': {
                borderColor: 'rgba(125, 224, 204, 0.8)',
                backgroundColor: 'rgba(125, 224, 204, 0.22)',
              },
            }}
          >
            {isOwner() ? 'Owner Dashboard' : 'User Dashboard'}
          </Button>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              py: 1,
              borderRadius: 2,
              background: 'rgba(255, 255, 255, 0.1)',
              maxWidth: 250,
              cursor: 'default',
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <Typography variant="body1" noWrap sx={{ color: 'white', fontWeight: 500, maxWidth: 145 }}>
              {userData?.name || userData?.email}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'white',
                background: 'rgba(255, 255, 255, 0.2)',
                px: 1,
                py: 0.5,
                borderRadius: 1,
                fontWeight: 500,
                cursor: 'default',
              }}
            >
              {isOwner() ? 'Owner' : isUser() ? 'User' : ''}
            </Typography>
          </Box>
          <IconButton
            size="large"
            id="profile-menu-button"
            aria-label="account of current user"
            aria-controls={profileAnchorEl ? 'profile-menu' : undefined}
            aria-haspopup="menu"
            aria-expanded={Boolean(profileAnchorEl)}
            onClick={handleProfileMenu}
            sx={{
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            {userData?.profilePicture ? (
              <Avatar 
                src={userData.profilePicture} 
                alt={userData.name}
                sx={{
                  width: 40,
                  height: 40,
                  border: '2px solid rgba(255, 255, 255, 0.5)',
                }}
              />
            ) : (
              <AccountCircle sx={{ fontSize: 40 }} />
            )}
          </IconButton>
          <Menu
            id="profile-menu"
            anchorEl={profileAnchorEl}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(profileAnchorEl)}
            onClose={handleClose}
            PaperProps={{
              sx: {
                mt: 1.5,
                borderRadius: 2,
                minWidth: 200,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              },
            }}
          >
            <MenuItem 
              onClick={handleLogout}
              sx={{
                py: 1.5,
                color: 'error.main',
                '&:hover': {
                  backgroundColor: 'rgba(211, 47, 47, 0.05)',
                },
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </Box>
      );
    }

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          variant="outlined"
          startIcon={<Home />}
          onClick={handleHome}
          sx={{
            color: 'white',
            borderColor: 'rgba(125, 224, 204, 0.55)',
            backgroundColor: location.pathname === '/' ? 'rgba(125, 224, 204, 0.14)' : 'transparent',
            cursor: isAuthenticated() ? 'default' : 'pointer',
            '&:hover': {
              borderColor: 'rgba(125, 224, 204, 0.85)',
              backgroundColor: 'rgba(125, 224, 204, 0.18)',
            },
          }}
        >
          Home
        </Button>
        
        {/* User Menu */}
        <Button
          variant="contained"
          id="user-menu-button"
          endIcon={<ArrowDropDown />}
          onClick={handleUserMenu}
          aria-haspopup="menu"
          aria-expanded={Boolean(userAnchorEl)}
          aria-controls={userAnchorEl ? 'user-menu' : undefined}
          sx={{
            backgroundColor: location.pathname.startsWith('/user-')
              ? 'rgba(125, 224, 204, 0.24)'
              : 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            '&:hover': {
              backgroundColor: 'rgba(125, 224, 204, 0.22)',
            },
          }}
        >
          User
        </Button>
        <Menu
          id="user-menu"
          anchorEl={userAnchorEl}
          open={Boolean(userAnchorEl)}
          onClose={handleClose}
          MenuListProps={{ 'aria-labelledby': 'user-menu-button' }}
          PaperProps={{
            sx: {
              mt: 1.5,
              borderRadius: 2,
              minWidth: 200,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            },
          }}
        >
          <MenuItem 
            onClick={() => { handleClose(); navigate('/user-login'); }}
            sx={{
              py: 1.5,
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            Sign In
          </MenuItem>
          <MenuItem 
            onClick={() => { handleClose(); navigate('/user-register'); }}
            sx={{
              py: 1.5,
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            Register
          </MenuItem>
        </Menu>

        {/* Owner Menu */}
        <Button
          variant="contained"
          id="owner-menu-button"
          endIcon={<ArrowDropDown />}
          onClick={handleOwnerMenu}
          aria-haspopup="menu"
          aria-expanded={Boolean(ownerAnchorEl)}
          aria-controls={ownerAnchorEl ? 'owner-menu' : undefined}
          sx={{
            backgroundColor: location.pathname.startsWith('/owner-')
              ? 'rgba(125, 224, 204, 0.24)'
              : 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            '&:hover': {
              backgroundColor: 'rgba(125, 224, 204, 0.22)',
            },
          }}
        >
          Parking Owner
        </Button>
        <Menu
          id="owner-menu"
          anchorEl={ownerAnchorEl}
          open={Boolean(ownerAnchorEl)}
          onClose={handleClose}
          MenuListProps={{ 'aria-labelledby': 'owner-menu-button' }}
          PaperProps={{
            sx: {
              mt: 1.5,
              borderRadius: 2,
              minWidth: 200,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            },
          }}
        >
          <MenuItem 
            onClick={() => { handleClose(); navigate('/owner-login'); }}
            sx={{
              py: 1.5,
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            Sign In
          </MenuItem>
          <MenuItem 
            onClick={() => { handleClose(); navigate('/owner-register'); }}
            sx={{
              py: 1.5,
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            Register
          </MenuItem>
        </Menu>
      </Box>
    );
  };

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{
          top: 0,
          zIndex: theme.zIndex.appBar,
          background: 'linear-gradient(115deg, #102B34 0%, #123B4A 58%, #174A53 100%)',
          borderBottom: '1px solid rgba(125, 224, 204, 0.18)',
          borderRadius: 0,
          backdropFilter: 'blur(14px)',
          boxShadow: '0 8px 26px rgba(4, 17, 21, 0.22)',
          '& .MuiToolbar-root': {
            minHeight: { xs: 64, md: 76 },
            paddingLeft: { xs: 2, sm: 3, lg: 5 },
            paddingRight: { xs: 2, sm: 3, lg: 5 },
          },
        }}
      >
        <Toolbar sx={{ py: 1, gap: 2 }}>
          <ButtonBase
            onClick={handleHome}
            aria-label="ParkEase home"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              color: 'white',
              borderRadius: 2,
              textAlign: 'left',
              flexGrow: 1,
              flexShrink: 0,
              '&:focus-visible': {
                outline: '2px solid #7DE0CC',
                outlineOffset: 4,
              },
              '&:hover': {
                opacity: 0.88,
              },
              transition: 'opacity 0.2s ease',
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 2,
                color: '#102B34',
                background: 'linear-gradient(145deg, #7DE0CC, #35B8A6)',
                boxShadow: '0 5px 14px rgba(0, 0, 0, 0.18)',
              }}
            >
              <LocalParking />
            </Box>
            <Box>
              <Typography
                component="span"
                sx={{
                  display: 'block',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  lineHeight: 1.15,
                  fontSize: { xs: '1.1rem', sm: '1.25rem' },
                }}
              >
                ParkEase
              </Typography>
              <Typography
                component="span"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  color: 'rgba(255,255,255,0.68)',
                  fontSize: '0.68rem',
                }}
              >
                Parking made simpler
              </Typography>
            </Box>
          </ButtonBase>
          {isMobile ? (
            <IconButton
              edge="end"
              color="inherit"
              aria-label="Open navigation menu"
              aria-controls="mobile-navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              sx={{
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            renderDesktopMenu()
          )}
        </Toolbar>
      </AppBar>
      {renderMobileMenu()}
      {renderLogoutDialog()}
      {renderBackDialog()}
    </>
  );
};

export default Navbar; 