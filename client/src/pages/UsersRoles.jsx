import React, { useState, useEffect } from 'react';
import { 
  Box, Card, CardContent, Typography, Grid, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, 
  DialogTitle, DialogContent, DialogActions, Select, MenuItem, InputLabel, 
  FormControl, Alert, Chip
} from '@mui/material';
import { SupervisorAccount, PersonAddAlt1, Shield, AdminPanelSettings, Key } from '@mui/icons-material';

const UsersRoles = () => {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    roleId: '3',
    status: 'ACTIVE'
  });

  const loadUsers = () => {
    const stored = localStorage.getItem('banking_users_list');
    if (stored) {
      setUsers(JSON.parse(stored));
    } else {
      const initialUsers = [
        { id: 1, username: 'admin', email: 'admin@securebank.com', role: 'ADMINISTRATOR', status: 'ACTIVE', branch: 'Main Headquarter' },
        { id: 2, username: 'manager', email: 'manager@securebank.com', role: 'MANAGER', status: 'ACTIVE', branch: 'Downtown Branch' },
        { id: 3, username: 'teller', email: 'teller@securebank.com', role: 'TELLER', status: 'ACTIVE', branch: 'Uptown Branch' }
      ];
      localStorage.setItem('banking_users_list', JSON.stringify(initialUsers));
      setUsers(initialUsers);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleOpen = () => {
    setOpen(true);
    setFormData({ username: '', email: '', roleId: '3', status: 'ACTIVE' });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email) return;

    const roleName = formData.roleId === '1' ? 'ADMINISTRATOR' : 
                     formData.roleId === '2' ? 'MANAGER' : 'TELLER';

    const newUser = {
      id: Date.now(),
      username: formData.username.toLowerCase(),
      email: formData.email,
      role: roleName,
      status: formData.status,
      branch: 'Main Headquarter'
    };

    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem('banking_users_list', JSON.stringify(updated));
    handleClose();
  };

  const getRoleBadgeColor = (role) => {
    if (role === 'ADMINISTRATOR') return 'error';
    if (role === 'MANAGER') return 'warning';
    return 'info';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Title & Action */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Users & Roles Access Management</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Configure administrative access credentials and security roles</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<PersonAddAlt1 />} 
          onClick={handleOpen}
          sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', px: 3, py: 1.25, fontWeight: 700 }}
        >
          Add Operator User
        </Button>
      </Box>

      {/* Access Grid Layout */}
      <Grid container spacing={4}>
        
        {/* Left Side: Users List */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ borderRadius: '16px', bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', boxShadow: 'none' }}>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Username</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Email Address</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Assigned Role</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Linked Branch</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((usr) => (
                    <TableRow key={usr.id} hover>
                      <TableCell sx={{ fontWeight: 700, color: '#0A2540' }}>{usr.username}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{usr.email}</TableCell>
                      <TableCell>
                        <Chip 
                          label={usr.role} 
                          color={getRoleBadgeColor(usr.role)}
                          size="small" 
                          sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} 
                        />
                      </TableCell>
                      <TableCell>{usr.branch}</TableCell>
                      <TableCell>
                        <Chip 
                          label={usr.status} 
                          color="success" 
                          variant="outlined" 
                          size="small" 
                          sx={{ fontWeight: 800, borderRadius: '20px', fontSize: '10px' }} 
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Right Side: Role Permissions Map */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ borderRadius: '16px', bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', p: 3, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <AdminPanelSettings sx={{ color: '#2563EB', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 800 }}>Role Matrix Permissions</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Administrator */}
              <Box>
                <Chip label="ADMINISTRATOR" color="error" size="small" sx={{ fontWeight: 800, mb: 1, borderRadius: '6px' }} />
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600, fontSize: '12px' }}>
                  Full root access: User administration, reports, client overrides, loan authorizations, and transfer auditing.
                </Typography>
              </Box>
              
              {/* Manager */}
              <Box>
                <Chip label="MANAGER" color="warning" size="small" sx={{ fontWeight: 800, mb: 1, borderRadius: '6px' }} />
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600, fontSize: '12px' }}>
                  Branch management access: View metrics, edit accounts, approve loans, deposit funds, and execute reports.
                </Typography>
              </Box>

              {/* Teller */}
              <Box>
                <Chip label="TELLER" color="info" size="small" sx={{ fontWeight: 800, mb: 1, borderRadius: '6px' }} />
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600, fontSize: '12px' }}>
                  Front-office operator access: Create customers, register bank checking/savings accounts, deposits and withdrawals.
                </Typography>
              </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Add User Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Register System Operator</DialogTitle>
        <form onSubmit={handleAddUser}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            
            <TextField
              fullWidth
              required
              name="username"
              label="Username"
              value={formData.username}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <TextField
              fullWidth
              required
              name="email"
              label="Official Email Address"
              type="email"
              value={formData.email}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <FormControl fullWidth required>
              <InputLabel id="role-select-label">Assign System Role</InputLabel>
              <Select
                labelId="role-select-label"
                name="roleId"
                value={formData.roleId}
                label="Assign System Role"
                onChange={handleChange}
                sx={{ borderRadius: '12px' }}
              >
                <MenuItem value="3">TELLER (Front-office Teller)</MenuItem>
                <MenuItem value="2">MANAGER (Branch Manager)</MenuItem>
                <MenuItem value="1">ADMINISTRATOR (Super Administrator)</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="status-select-label">Account Status</InputLabel>
              <Select
                labelId="status-select-label"
                name="status"
                value={formData.status}
                label="Account Status"
                onChange={handleChange}
                sx={{ borderRadius: '12px' }}
              >
                <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                <MenuItem value="SUSPENDED">SUSPENDED</MenuItem>
              </Select>
            </FormControl>

          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose} sx={{ color: '#64748B', fontWeight: 700 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              sx={{ borderRadius: '12px', px: 3, bgcolor: '#2563EB', fontWeight: 700 }}
            >
              Add User
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default UsersRoles;
