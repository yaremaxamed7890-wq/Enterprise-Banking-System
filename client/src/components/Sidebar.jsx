import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider, Button 
} from '@mui/material';
import { 
  Dashboard, People, AccountBalance, SwapHoriz, RequestQuote, Assessment, History, 
  ExitToApp, Settings, AccountBalanceWallet, GroupAdd, SupervisorAccount
} from '@mui/icons-material';

const sidebarWidth = 260;

const Sidebar = () => {
  const { user, logout, hasPermission } = useAuth();
  const navigate = useNavigate();

  // Unified items following mockup layout
  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/', permission: null },
    { text: 'Customers', icon: <People />, path: '/customers', permission: 'VIEW_CUSTOMER' },
    { text: 'Accounts', icon: <AccountBalance />, path: '/accounts', permission: 'VIEW_ACCOUNT' },
    { text: 'Transactions', icon: <SwapHoriz />, path: '/transactions', permission: 'VIEW_ACCOUNT' },
    { text: 'Loans', icon: <RequestQuote />, path: '/loans', permission: 'VIEW_LOAN' },
    { text: 'Payments', icon: <AccountBalanceWallet />, path: '/payments', permission: 'VIEW_LOAN' },
    { text: 'Beneficiaries', icon: <GroupAdd />, path: '/beneficiaries', permission: 'VIEW_ACCOUNT' },
    { text: 'Reports', icon: <Assessment />, path: '/reports', permission: 'VIEW_REPORTS' },
    { text: 'Audit Logs', icon: <History />, path: '/audit-logs', permission: 'VIEW_AUDIT' },
    { text: 'Users & Roles', icon: <SupervisorAccount />, path: '/users-roles', permission: 'MANAGE_USERS' }
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: sidebarWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { 
          width: sidebarWidth, 
          boxSizing: 'border-box',
          backgroundColor: '#0A2540', // Ref theme navy blue
          color: '#FFFFFF',
          borderRight: 'none',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '4px 0 25px rgba(0,0,0,0.05)'
        },
      }}
    >
      {/* Brand Header */}
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
        <AccountBalance sx={{ color: '#38BDF8', fontSize: 32 }} />
        <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.5px', fontSize: '22px' }}>
          SecureBank
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mx: 2, my: 1 }} />

      {/* Navigation List */}
      <Box sx={{ overflow: 'auto', flexGrow: 1, px: 2, py: 1 }}>
        <List sx={{ p: 0 }}>
          {menuItems.map((item) => {
            if (item.permission && !hasPermission(item.permission)) return null;
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                    borderRadius: '12px',
                    color: isActive ? '#38BDF8' : '#94A3B8'
                  })}
                  sx={{
                    py: 1.25,
                    px: 2,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      color: '#FFFFFF',
                      '& .MuiListItemIcon-root': { color: '#38BDF8' }
                    },
                    transition: 'all 0.2s ease'
                  }}
                >
                  <ListItemIcon sx={{ color: 'inherit', minWidth: 36, fontSize: 22 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ fontSize: '14px', fontWeight: 600 }} 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Sidebar Footer */}
      <Box sx={{ p: 3, mt: 'auto' }}>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 2 }} />
        
        {/* Settings Button */}
        <ListItem disablePadding sx={{ mb: 1.5 }}>
          <ListItemButton
            component={NavLink}
            to="/settings"
            style={({ isActive }) => ({
              backgroundColor: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
              borderRadius: '12px',
              color: isActive ? '#38BDF8' : '#94A3B8'
            })}
            sx={{
              py: 1,
              px: 2,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#FFFFFF'
              }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '14px', fontWeight: 600 }} />
          </ListItemButton>
        </ListItem>

        {/* Logout Button */}
        <Button
          fullWidth
          variant="contained"
          color="error"
          startIcon={<ExitToApp />}
          onClick={handleLogout}
          sx={{
            borderRadius: '12px',
            textTransform: 'none',
            fontWeight: 700,
            py: 1.25,
            fontSize: '14px',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: '#EF4444',
            '&:hover': { 
              backgroundColor: '#EF4444',
              color: '#FFFFFF'
            },
            transition: 'all 0.2s ease'
          }}
        >
          Logout
        </Button>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
