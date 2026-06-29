import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Box, Card, CardContent, Typography, Grid, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, 
  DialogTitle, DialogContent, DialogActions, Select, MenuItem, InputLabel, 
  FormControl, Alert, CircularProgress, Badge
} from '@mui/material';
import { 
  Payments as PaymentsIcon, AddCard, Payment, AccountBalanceWallet, 
  MonetizationOn, TaskAlt 
} from '@mui/icons-material';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loans, setLoans] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Pay Dialog State
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    loanId: '',
    accountId: '',
    amount: ''
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch payments history
      const payRes = await api.get('/loans/payments/history');
      if (payRes.success) {
        setPayments(payRes.data);
      }

      // Fetch active approved loans for dropdown selection
      const loansRes = await api.get('/loans');
      if (loansRes.success) {
        setLoans(loansRes.data.filter(l => l.STATUS === 'APPROVED'));
      }

      // Fetch active accounts for payment source
      const accsRes = await api.get('/accounts');
      if (accsRes.success) {
        setAccounts(accsRes.data.filter(a => a.STATUS === 'ACTIVE'));
      }

    } catch (err) {
      setError(err.message || 'Failed to retrieve payment records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpen = () => {
    setOpen(true);
    setFormData({ loanId: '', accountId: '', amount: '' });
    setError('');
    setSuccessMsg('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitLoading(true);

    try {
      const res = await api.post('/payments/pay', {
        loanId: parseInt(formData.loanId),
        accountId: parseInt(formData.accountId),
        amount: parseFloat(formData.amount)
      });

      if (res.success) {
        setSuccessMsg('Loan payment processed successfully!');
        fetchData();
        setTimeout(() => handleClose(), 1500);
      }
    } catch (err) {
      setError(err.message || 'Failed to submit loan payment.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const totalPaymentsAmount = payments.reduce((acc, curr) => acc + (curr.AMOUNT || 0), 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Title & Action */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Installments & Payments</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Submit loan repayments and monitor billing schedules</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddCard />} 
          onClick={handleOpen}
          sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', px: 3, py: 1.25, fontWeight: 700 }}
        >
          Pay Installment
        </Button>
      </Box>

      {/* Stats Widgets */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#FFFFFF', borderRadius: '16px' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(59, 130, 246, 0.1)', color: '#2563EB', borderRadius: '12px' }}>
                <PaymentsIcon sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600 }}>Total Payments Processed</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>{payments.length}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#FFFFFF', borderRadius: '16px' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '12px' }}>
                <MonetizationOn sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600 }}>Aggregate Payments Volume</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
                  ${totalPaymentsAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#FFFFFF', borderRadius: '16px' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', borderRadius: '12px' }}>
                <Payment sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600 }}>Pending Billable Loans</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>{loans.length}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Grid Table */}
      <Card sx={{ borderRadius: '16px', bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', boxShadow: 'none' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}><CircularProgress /></Box>
        ) : payments.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No billing payments captured in the system.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Payment ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Loan ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Amount Paid</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Transaction Reference</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Payment Date</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {payments.map((pay) => (
                  <TableRow key={pay.PAYMENT_ID} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{pay.PAYMENT_ID}</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{pay.LOAN_ID}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#10B981' }}>
                      ${(pay.AMOUNT || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell sx={{ fontFamily: 'monospace' }}>{pay.REFERENCE || '-'}</TableCell>
                    <TableCell>{pay.PAYMENT_DATE ? new Date(pay.PAYMENT_DATE).toLocaleString() : '-'}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'inline-block', px: 1.5, py: 0.5, borderRadius: '20px', fontSize: '11px', fontWeight: 800, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10B981' }}>
                        SETTLED
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* Pay Installment Modal Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Process Installment Payment</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}
            {successMsg && <Alert severity="success" sx={{ borderRadius: '12px' }}>{successMsg}</Alert>}

            <FormControl fullWidth required>
              <InputLabel id="loan-select-label">Select Billable Loan</InputLabel>
              <Select
                labelId="loan-select-label"
                name="loanId"
                value={formData.loanId}
                label="Select Billable Loan"
                onChange={handleChange}
                sx={{ borderRadius: '12px' }}
              >
                {loans.map(loan => (
                  <MenuItem key={loan.LOAN_ID} value={loan.LOAN_ID}>
                    Loan ID: {loan.LOAN_ID} (Cust Name: {loan.CUSTOMER_NAME}) - Outstanding Balance: ${loan.REMAINING_BALANCE.toLocaleString()}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel id="account-select-label">Select Debit Source Account</InputLabel>
              <Select
                labelId="account-select-label"
                name="accountId"
                value={formData.accountId}
                label="Select Debit Source Account"
                onChange={handleChange}
                sx={{ borderRadius: '12px' }}
              >
                {accounts.map(acc => (
                  <MenuItem key={acc.ACCOUNT_ID} value={acc.ACCOUNT_ID}>
                    {acc.ACCOUNT_NUMBER} ({acc.CUSTOMER_NAME}) - Bal: ${acc.BALANCE.toLocaleString()}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              name="amount"
              label="Installment Amount ($)"
              type="number"
              inputProps={{ min: "0.01", step: "0.01" }}
              value={formData.amount}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose} sx={{ color: '#64748B', fontWeight: 700 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={submitLoading}
              sx={{ borderRadius: '12px', px: 3, bgcolor: '#2563EB', fontWeight: 700 }}
            >
              {submitLoading ? <CircularProgress size={20} color="inherit" /> : 'Confirm Payment'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Payments;
