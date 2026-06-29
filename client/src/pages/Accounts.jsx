import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, 
  Alert, CircularProgress, TextField, MenuItem, IconButton, Chip,
  FormControl, InputLabel, Select
} from '@mui/material';
import { Add, Block, Download } from '@mui/icons-material';

const Accounts = () => {
  const { hasPermission } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Dialog Open Account
  const [open, setOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  // Form Fields
  const [customerId, setCustomerId] = useState('');
  const [accountType, setAccountType] = useState('CHECKING');
  const [overdraftLimit, setOverdraftLimit] = useState('500.00');

  const fetchData = async () => {
    try {
      setLoading(true);
      const accRes = await api.get('/accounts');
      if (accRes.success) {
        setAccounts(accRes.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch accounts.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomersList = async () => {
    try {
      const res = await api.get('/customers');
      if (res.success) {
        setCustomers(res.data);
      }
    } catch (err) {
      console.warn('Failed to load customers for select list:', err.message);
    }
  };

  useEffect(() => {
    fetchData();
    fetchCustomersList();
  }, []);

  const handleOpenCreate = () => {
    setFormError('');
    setCustomerId('');
    setAccountType('CHECKING');
    setOverdraftLimit('500.00');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpenAccount = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!customerId || !accountType) {
      setFormError('Please select a customer and account type.');
      return;
    }

    setFormLoading(true);
    try {
      const res = await api.post('/accounts/open', {
        customerId,
        accountType,
        overdraftLimit: accountType === 'SAVINGS' ? 0 : parseFloat(overdraftLimit)
      });
      if (res.success) {
        handleClose();
        fetchData();
      }
    } catch (err) {
      setFormError(err.message || 'Failed to open account.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleCloseAccount = async (id) => {
    if (!window.confirm('Are you sure you want to close this account? Balance must be exactly $0.00.')) {
      return;
    }

    try {
      const res = await api.put('/accounts/close', { accountId: id });
      if (res.success) {
        fetchData();
      }
    } catch (err) {
      alert(err.message || 'Failed to close account.');
    }
  };

  const handleExportCSV = () => {
    if (accounts.length === 0) return;
    const headers = ['Account ID', 'Account Number', 'Customer Name', 'Account Type', 'Overdraft Limit', 'Balance', 'Status'];
    const csvRows = [headers.join(',')];
    accounts.forEach(a => {
      csvRows.push([
        a.ACCOUNT_ID,
        `"${a.ACCOUNT_NUMBER}"`,
        `"${a.CUSTOMER_NAME}"`,
        a.ACCOUNT_TYPE,
        a.OVERDRAFT_LIMIT || 0,
        a.BALANCE || 0,
        a.STATUS
      ].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `bank_accounts_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Bank Accounts</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Dashboard &gt; Accounts</Typography>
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
          {hasPermission('OPEN_ACCOUNT') && (
            <Button 
              variant="contained" 
              startIcon={<Add />} 
              onClick={handleOpenCreate} 
              sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', fontWeight: 700, px: 3 }}
            >
              Open New Account
            </Button>
          )}
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}

      {/* Accounts List Table Card */}
      <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : accounts.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No checking or savings accounts found.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Account ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Account Number</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Customer Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Overdraft Limit</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Balance</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {accounts.map((acc) => (
                  <TableRow key={acc.ACCOUNT_ID} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{acc.ACCOUNT_ID}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0F172A', fontFamily: 'monospace', fontSize: '14px' }}>
                      {acc.ACCOUNT_NUMBER}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{acc.CUSTOMER_NAME}</TableCell>
                    <TableCell>
                      <Chip 
                        label={acc.ACCOUNT_TYPE} 
                        color={acc.ACCOUNT_TYPE === 'SAVINGS' ? 'success' : 'secondary'} 
                        size="small" 
                        sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} 
                      />
                    </TableCell>
                    <TableCell sx={{ color: '#64748B', fontWeight: 600 }}>
                      ${acc.OVERDRAFT_LIMIT.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#0F172A' }}>
                      ${acc.BALANCE.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={acc.STATUS} 
                        color={acc.STATUS === 'ACTIVE' ? 'success' : 'error'} 
                        size="small" 
                        sx={{ fontWeight: 800, borderRadius: '20px', fontSize: '10px' }} 
                      />
                    </TableCell>
                    <TableCell align="right">
                      {hasPermission('CLOSE_ACCOUNT') && acc.STATUS === 'ACTIVE' && (
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<Block />}
                          onClick={() => handleCloseAccount(acc.ACCOUNT_ID)}
                          sx={{ 
                            textTransform: 'none', 
                            borderRadius: '10px', 
                            fontWeight: 700,
                            borderColor: '#FEE2E2',
                            color: '#EF4444',
                            bgcolor: 'rgba(239, 68, 68, 0.02)',
                            '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)', borderColor: '#EF4444' }
                          }}
                        >
                          Close Account
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* Open Account Dialog */}
      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: '16px', maxWidth: 460 } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Open New Account</DialogTitle>
        <form onSubmit={handleOpenAccount}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {formError && <Alert severity="error" sx={{ borderRadius: '10px' }}>{formError}</Alert>}
            
            <FormControl fullWidth required>
              <InputLabel id="cust-profile-select">Select Customer Profile</InputLabel>
              <Select
                labelId="cust-profile-select"
                value={customerId}
                label="Select Customer Profile"
                onChange={(e) => setCustomerId(e.target.value)}
                sx={{ borderRadius: '12px' }}
              >
                {customers.map((cust) => (
                  <MenuItem key={cust.CUSTOMER_ID} value={cust.CUSTOMER_ID}>
                    {cust.FULL_NAME} (ID: {cust.CUSTOMER_ID})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel id="acc-type-select">Account Type</InputLabel>
              <Select
                labelId="acc-type-select"
                value={accountType}
                label="Account Type"
                onChange={(e) => setAccountType(e.target.value)}
                sx={{ borderRadius: '12px' }}
              >
                <MenuItem value="CHECKING">Checking Account</MenuItem>
                <MenuItem value="SAVINGS">Savings Account</MenuItem>
              </Select>
            </FormControl>

            {accountType === 'CHECKING' && (
              <TextField
                fullWidth
                label="Approved Overdraft Limit ($)"
                type="number"
                inputProps={{ min: "0", step: "0.01" }}
                value={overdraftLimit}
                onChange={(e) => setOverdraftLimit(e.target.value)}
                variant="outlined"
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
              {formLoading ? <CircularProgress size={20} color="inherit" /> : 'Confirm Opening'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Accounts;
