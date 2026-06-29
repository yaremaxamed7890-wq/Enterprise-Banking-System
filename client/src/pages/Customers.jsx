import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, Button, TextField, Dialog, DialogTitle, DialogContent, 
  DialogActions, Alert, CircularProgress, IconButton, Avatar, Chip
} from '@mui/material';
import { Add, Search, Edit, Delete, Download } from '@mui/icons-material';

const Customers = () => {
  const { hasPermission } = useAuth();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  
  // Dialog controls
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  
  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [dob, setDob] = useState('');

  const fetchCustomers = async (query = '') => {
    try {
      setLoading(true);
      const res = await api.get(`/customers?search=${query}`);
      if (res.success) {
        setCustomers(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch customer list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    fetchCustomers(e.target.value);
  };

  const handleOpenCreate = () => {
    setEditId(null);
    setFormError('');
    setFullName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setDob('');
    setOpen(true);
  };

  const handleOpenEdit = (cust) => {
    setEditId(cust.CUSTOMER_ID);
    setFormError('');
    setFullName(cust.FULL_NAME);
    setEmail(cust.EMAIL);
    setPhone(cust.PHONE || '');
    setAddress(cust.ADDRESS || '');
    setDob(cust.DATE_OF_BIRTH ? new Date(cust.DATE_OF_BIRTH).toISOString().split('T')[0] : '');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    
    if (!fullName || !email || (!editId && !dob)) {
      setFormError('Please fill in all mandatory fields.');
      return;
    }

    setFormLoading(true);
    try {
      if (editId) {
        // Update
        const res = await api.put(`/customers/${editId}`, { fullName, email, phone, address });
        if (res.success) {
          handleClose();
          fetchCustomers(search);
        }
      } else {
        // Create
        const res = await api.post('/customers', { fullName, email, phone, address, dateOfBirth: dob });
        if (res.success) {
          handleClose();
          fetchCustomers(search);
        }
      }
    } catch (err) {
      setFormError(err.message || 'Action failed.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer profile? This action will cascade.')) {
      return;
    }

    try {
      const res = await api.delete(`/customers/${id}`);
      if (res.success) {
        fetchCustomers(search);
      }
    } catch (err) {
      alert(err.message || 'Failed to delete customer.');
    }
  };

  const handleExportCSV = () => {
    if (customers.length === 0) return;
    const headers = ['Customer ID', 'Full Name', 'Email', 'Phone', 'Accounts Count', 'Total Balance', 'Status'];
    const csvRows = [headers.join(',')];
    customers.forEach(c => {
      csvRows.push([
        c.CUSTOMER_ID,
        `"${c.FULL_NAME}"`,
        c.EMAIL,
        c.PHONE || 'N/A',
        c.TOTAL_ACCOUNTS || 0,
        c.TOTAL_BALANCE || 0,
        c.STATUS
      ].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `customers_registry_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Customers</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Dashboard &gt; Customers</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="outlined" 
            startIcon={<Download />} 
            onClick={handleExportCSV}
            sx={{ borderRadius: '12px', border: '1px solid #E2E8F0', color: '#64748B', fontWeight: 700, textTransform: 'none', px: 2.5 }}
          >
            Export
          </Button>
          {hasPermission('CREATE_CUSTOMER') && (
            <Button 
              variant="contained" 
              startIcon={<Add />} 
              onClick={handleOpenCreate} 
              sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', fontWeight: 700, px: 3 }}
            >
              Add Customer
            </Button>
          )}
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}

      {/* Filter and Table Card */}
      <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF' }}>
        
        {/* Search Inputs */}
        <Box sx={{ p: 3, borderBottom: '1px solid #E2E8F0', display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            placeholder="Search customers..."
            value={search}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: <Search sx={{ color: '#94A3B8', mr: 1, fontSize: 20 }} />,
              sx: { borderRadius: '12px', height: '48px', bgcolor: '#F8FAFC' }
            }}
          />
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : customers.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No customer profiles found.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Customer ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Full Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Phone</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Created At</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {customers.map((cust) => (
                  <TableRow key={cust.CUSTOMER_ID} hover>
                    <TableCell sx={{ fontWeight: 600 }}>CUS-{cust.CUSTOMER_ID.toString().padStart(3, '0')}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: 'rgba(37, 99, 235, 0.1)', color: '#2563EB', fontWeight: 800, width: 34, height: 34, fontSize: '13px' }}>
                          {cust.FULL_NAME.substring(0,2).toUpperCase()}
                        </Avatar>
                        <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '14px' }}>
                          {cust.FULL_NAME}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{cust.EMAIL}</TableCell>
                    <TableCell>{cust.PHONE || '-'}</TableCell>
                    <TableCell>
                      <Chip 
                        label={cust.STATUS} 
                        color={cust.STATUS === 'ACTIVE' ? 'success' : 'error'} 
                        size="small" 
                        sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} 
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '13px', color: '#64748B' }}>
                      {cust.CREATED_AT ? new Date(cust.CREATED_AT).toLocaleDateString() : 'May 20, 2026'}
                    </TableCell>
                    <TableCell align="right">
                      {hasPermission('UPDATE_CUSTOMER') && (
                        <IconButton color="primary" onClick={() => handleOpenEdit(cust)} sx={{ mr: 0.5, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px' }}>
                          <Edit fontSize="small" />
                        </IconButton>
                      )}
                      {hasPermission('DELETE_CUSTOMER') && (
                        <IconButton color="error" onClick={() => handleDelete(cust.CUSTOMER_ID)} sx={{ bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px' }}>
                          <Delete fontSize="small" />
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* Register/Edit Customer Dialog */}
      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: '16px', maxWidth: 480 } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>
          {editId ? 'Modify Customer Profile' : 'Register New Customer'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {formError && <Alert severity="error" sx={{ borderRadius: '10px' }}>{formError}</Alert>}
            
            <TextField
              fullWidth
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              variant="outlined"
              required
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
              required
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            
            <TextField
              fullWidth
              label="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              variant="outlined"
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            
            <TextField
              fullWidth
              label="Home Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              variant="outlined"
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            
            {!editId && (
              <TextField
                fullWidth
                label="Date of Birth"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                variant="outlined"
                InputLabelProps={{ shrink: true }}
                required
                InputProps={{ sx: { borderRadius: '12px' } }}
              />
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleClose} sx={{ textTransform: 'none', color: '#64748B', fontWeight: 700 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={formLoading}
              sx={{ textTransform: 'none', borderRadius: '12px', px: 3, fontWeight: 700, bgcolor: '#2563EB' }}
            >
              {formLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Profile'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Customers;
