import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton, Avatar, Menu, MenuItem, InputBase, Badge } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { Settings, ExitToApp, Search, Notifications, CalendarMonth } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Topbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleClose();
    await logout();
    navigate('/login');
  };

  // Convert role ID to beautiful title
  const getRoleTitle = (roleName) => {
    if (roleName === 'ADMINISTRATOR') return 'Super Admin';
    if (roleName === 'MANAGER') return 'Branch Manager';
    return 'Bank Teller';
  };

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{ 
        backgroundColor: '#FFFFFF', 
        borderBottom: '1px solid #E2E8F0',
        color: '#0A2540',
        px: 2,
        py: 0.5
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        
        {/* Mock Search Bar (matches mockup style) */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            bgcolor: '#F1F5F9', 
            borderRadius: '24px', 
            px: 2.5, 
            py: 0.75,
            width: '400px'
          }}
        >
          <Search sx={{ color: '#94A3B8', mr: 1, fontSize: 20 }} />
          <InputBase
            placeholder="Search for customers, accounts, transactions..."
            sx={{ 
              fontSize: '13px', 
              width: '100%', 
              fontWeight: 500,
              color: '#0F172A',
              '&::placeholder': { color: '#94A3B8', opacity: 1 }
            }}
          />
        </Box>
        
        {/* Right Info Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3.5 }}>
          
          {/* Mock Clock Calendar widget */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', px: 2, py: 0.75 }}>
            <CalendarMonth sx={{ color: '#64748B', fontSize: 18 }} />
            <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600, fontSize: '13px' }}>
              {currentTime.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} | {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Typography>
          </Box>

          {/* Notifications Bell */}
          <IconButton size="medium" sx={{ bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', p: 1, borderRadius: '8px' }}>
            <Badge variant="dot" color="error" overlap="rectangular">
              <Notifications sx={{ color: '#64748B', fontSize: 20 }} />
            </Badge>
          </IconButton>
          
          {/* User Details Dropdown */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0F172A', fontSize: '14px', lineHeight: 1.2 }}>
                {user?.username ? user.username.charAt(0).toUpperCase() + user.username.slice(1) : 'Admin User'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600, fontSize: '11px' }}>
                {getRoleTitle(user?.roleName)}
              </Typography>
            </Box>

            <IconButton onClick={handleMenu} sx={{ p: 0 }}>
              <Avatar 
                sx={{ 
                  bgcolor: '#2563EB', 
                  width: 40, 
                  height: 40, 
                  fontSize: '16px', 
                  fontWeight: 800,
                  boxShadow: '0 0 0 2px #FFFFFF, 0 0 0 4px #2563EB'
                }}
              >
                {user?.username?.substring(0, 2).toUpperCase()}
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
                  borderRadius: '16px',
                  minWidth: '180px',
                  border: '1px solid #E2E8F0'
                }
              }}
            >
              <MenuItem onClick={handleClose} disabled sx={{ borderBottom: '1px solid #F1F5F9', pb: 1.5, mb: 1 }}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0A2540' }}>
                    {user?.username}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>
                    {user?.roleName}
                  </Typography>
                </Box>
              </MenuItem>
              <MenuItem onClick={() => { handleClose(); navigate('/settings'); }} sx={{ py: 1, fontSize: '14px', fontWeight: 600, color: '#64748B' }}>
                <Settings fontSize="small" sx={{ mr: 1.5, color: '#64748B' }} />
                Settings
              </MenuItem>
              <MenuItem onClick={handleLogout} sx={{ py: 1, fontSize: '14px', fontWeight: 600, color: '#EF4444' }}>
                <ExitToApp fontSize="small" sx={{ mr: 1.5, color: '#EF4444' }} />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
