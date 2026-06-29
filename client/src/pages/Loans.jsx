import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Box, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, 
  Alert, CircularProgress, TextField, MenuItem, Chip, Grid, FormControl, InputLabel, Select
} from '@mui/material';
import { Add, CheckCircle, Paid, Download, AccountBalance, AccountBalanceWallet, RequestQuote } from '@mui/icons-material';

const Loans = () => {
  const { hasPermission } = useAuth();
  const [loans, setLoans] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Dialog Apply Loan
  const [openApply, setOpenApply] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);
  const [applyError, setApplyError] = useState('');
  
  // Form fields Apply
  const [customerId, setCustomerId] = useState('');
  const [loanType, setLoanType] = useState('PERSONAL');
  const [amount, setAmount] = useState('');
  const [termMonths, setTermMonths] = useState('12');

  // Dialog Pay Loan
  const [openPay, setOpenPay] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [payError, setPayError] = useState('');
  
  // Form fields Pay
  const [selectedLoanId, setSelectedLoanId] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState('');
  const [payAmount, setPayAmount] = useState('');

  const fetchLoansData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/loans');
      if (res.success) {
        setLoans(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load loan ledgers.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSupportingData = async () => {
    try {
      const custRes = await api.get('/customers');
      if (custRes.success) setCustomers(custRes.data);
      
      const accRes = await api.get('/accounts');
      if (accRes.success) setAccounts(accRes.data);
    } catch (err) {
      console.warn('Failed to load supporting data:', err.message);
    }
  };

  useEffect(() => {
    fetchLoansData();
    fetchSupportingData();
  }, []);

  const handleOpenApply = () => {
    setApplyError('');
    setCustomerId('');
    setLoanType('PERSONAL');
    setAmount('');
    setTermMonths('12');
    setOpenApply(true);
  };

  const handleCloseApply = () => setOpenApply(false);

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setApplyError('');
    if (!customerId || !amount || parseFloat(amount) <= 0) {
      setApplyError('Please fill in all mandatory fields.');
      return;
    }

    setApplyLoading(true);
    try {
      const res = await api.post('/loans/apply', {
        customerId,
        loanType,
        amount: parseFloat(amount),
        termMonths: parseInt(termMonths)
      });
      if (res.success) {
        handleCloseApply();
        fetchLoansData();
      }
    } catch (err) {
      setApplyError(err.message || 'Failed to submit loan request.');
    } finally {
      setApplyLoading(false);
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm('Are you sure you want to approve and disburse this loan?')) {
      return;
    }
    
    try {
      const res = await api.put('/loans/approve', { loanId: id });
      if (res.success) {
        fetchLoansData();
        fetchSupportingData(); // Refreshes accounts with the payout
      }
    } catch (err) {
      alert(err.message || 'Failed to approve loan.');
    }
  };

  const handleOpenPay = (loan) => {
    setPayError('');
    setSelectedLoanId(loan.LOAN_ID);
    setSelectedAccountId('');
    setPayAmount(loan.REMAINING_BALANCE.toString());
    setOpenPay(true);
  };

  const handleClosePay = () => setOpenPay(false);

  const handlePaySubmit = async (e) => {
    e.preventDefault();
    setPayError('');
    
    if (!selectedAccountId || !payAmount || parseFloat(payAmount) <= 0) {
      setPayError('Please choose account and provide installment amount.');
      return;
    }

    setPayLoading(true);
    try {
      const res = await api.post('/payments/pay', {
        loanId: selectedLoanId,
        accountId: selectedAccountId,
        amount: parseFloat(payAmount)
      });
      if (res.success) {
        handleClosePay();
        fetchLoansData();
        fetchSupportingData();
      }
    } catch (err) {
      setPayError(err.message || 'Installment posting failed.');
    } finally {
      setPayLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (loans.length === 0) return;
    const headers = ['Loan ID', 'Borrower Name', 'Loan Type', 'Interest Rate', 'Principal', 'Total Paid', 'Remaining Balance', 'Status'];
    const csvRows = [headers.join(',')];
    loans.forEach(l => {
      csvRows.push([
        l.LOAN_ID,
        `"${l.CUSTOMER_NAME}"`,
        l.LOAN_TYPE,
        l.INTEREST_RATE,
        l.PRINCIPAL,
        l.TOTAL_PAID,
        l.REMAINING_BALANCE,
        l.STATUS
      ].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `loans_registry_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalOutstandingBalance = loans.reduce((acc, curr) => acc + (curr.STATUS === 'APPROVED' ? curr.REMAINING_BALANCE : 0), 0);
  const activeLoansCount = loans.filter(l => l.STATUS === 'APPROVED').length;
  const pendingLoansCount = loans.filter(l => l.STATUS === 'PENDING').length;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Lending & Loans</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Dashboard &gt; Loans</Typography>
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
          {hasPermission('APPLY_LOAN') && (
            <Button 
              variant="contained" 
              startIcon={<Add />} 
              onClick={handleOpenApply} 
              sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', fontWeight: 700, px: 3 }}
            >
              Apply Loan
            </Button>
          )}
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}

      {/* Lending Stats Widget Grid */}
      <Grid container spacing={3.25}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', borderRadius: '12px', display: 'flex' }}>
                <RequestQuote sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Outstanding Debt</Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>
                  ${totalOutstandingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '12px', display: 'flex' }}>
                <CheckCircle sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Active Lending Lines</Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>{activeLoansCount}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', borderRadius: '12px', display: 'flex' }}>
                <Paid sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Pending Review Actions</Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>{pendingLoansCount}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Loans Grid Table Card */}
      <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : loans.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No loan agreements recorded.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Loan ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Borrower Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Rate</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Principal</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Total Repaid</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Remaining Debt</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loans.map((loan) => (
                  <TableRow key={loan.LOAN_ID} hover>
                    <TableCell sx={{ fontWeight: 600 }}>LN-{loan.LOAN_ID.toString().padStart(4, '0')}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0F172A' }}>{loan.CUSTOMER_NAME}</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{loan.LOAN_TYPE}</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#64748B' }}>{loan.INTEREST_RATE}%</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      ${loan.PRINCIPAL.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell sx={{ color: '#10B981', fontWeight: 700 }}>
                      ${loan.TOTAL_PAID.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#EF4444' }}>
                      ${loan.REMAINING_BALANCE.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={loan.STATUS} 
                        color={
                          loan.STATUS === 'APPROVED' ? 'success' : 
                          loan.STATUS === 'PENDING' ? 'warning' : 
                          loan.STATUS === 'PAID' ? 'info' : 'error'
                        } 
                        size="small" 
                        sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} 
                      />
                    </TableCell>
                    <TableCell align="right">
                      {hasPermission('APPROVE_LOAN') && loan.STATUS === 'PENDING' && (
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<CheckCircle />}
                          onClick={() => handleApprove(loan.LOAN_ID)}
                          sx={{ textTransform: 'none', borderRadius: '10px', mr: 1, fontWeight: 700 }}
                        >
                          Approve
                        </Button>
                      )}
                      {hasPermission('PAY_LOAN') && loan.STATUS === 'APPROVED' && (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Paid />}
                          onClick={() => handleOpenPay(loan)}
                          sx={{ 
                            textTransform: 'none', 
                            borderRadius: '10px', 
                            fontWeight: 700,
                            borderColor: '#E2E8F0',
                            color: '#475569',
                            '&:hover': { bgcolor: '#F8FAFC', borderColor: '#CBD5E1' }
                          }}
                        >
                          Repay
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

      {/* Apply Loan Dialog */}
      <Dialog open={openApply} onClose={handleCloseApply} PaperProps={{ sx: { borderRadius: '16px', maxWidth: 460 } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Submit Loan Application</DialogTitle>
        <form onSubmit={handleApplySubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {applyError && <Alert severity="error" sx={{ borderRadius: '10px' }}>{applyError}</Alert>}
            
            <FormControl fullWidth required>
              <InputLabel id="borrower-select-label">Select Borrower Customer</InputLabel>
              <Select
                labelId="borrower-select-label"
                value={customerId}
                label="Select Borrower Customer"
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
              <InputLabel id="loan-type-select-label">Loan Type</InputLabel>
              <Select
                labelId="loan-type-select-label"
                value={loanType}
                label="Loan Type"
                onChange={(e) => setLoanType(e.target.value)}
                sx={{ borderRadius: '12px' }}
              >
                <MenuItem value="PERSONAL">Personal Loan (7.50%)</MenuItem>
                <MenuItem value="AUTO">Auto Loan (5.99%)</MenuItem>
                <MenuItem value="HOME">Home Mortgage (4.25%)</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              label="Requested Principal Amount ($)"
              type="number"
              inputProps={{ min: "1.00", step: "0.01" }}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              variant="outlined"
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <FormControl fullWidth required>
              <InputLabel id="term-select-label">Amortization Period</InputLabel>
              <Select
                labelId="term-select-label"
                value={termMonths}
                label="Amortization Period"
                onChange={(e) => setTermMonths(e.target.value)}
                sx={{ borderRadius: '12px' }}
              >
                <MenuItem value="12">12 Months (1 Year)</MenuItem>
                <MenuItem value="24">24 Months (2 Years)</MenuItem>
                <MenuItem value="36">36 Months (3 Years)</MenuItem>
                <MenuItem value="60">60 Months (5 Years)</MenuItem>
                <MenuItem value="120">120 Months (10 Years)</MenuItem>
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseApply} sx={{ textTransform: 'none', color: '#64748B', fontWeight: 700 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={applyLoading}
              sx={{ textTransform: 'none', borderRadius: '12px', px: 3, fontWeight: 700, bgcolor: '#2563EB' }}
            >
              {applyLoading ? <CircularProgress size={20} color="inherit" /> : 'Submit Application'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Repay Loan Dialog */}
      <Dialog open={openPay} onClose={handleClosePay} PaperProps={{ sx: { borderRadius: '16px', maxWidth: 460 } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Log Loan Payment Installment</DialogTitle>
        <form onSubmit={handlePaySubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {payError && <Alert severity="error" sx={{ borderRadius: '10px' }}>{payError}</Alert>}
            
            <FormControl fullWidth required>
              <InputLabel id="source-debit-select-label">Source Debit Account</InputLabel>
              <Select
                labelId="source-debit-select-label"
                value={selectedAccountId}
                label="Source Debit Account"
                onChange={(e) => setSelectedAccountId(e.target.value)}
                sx={{ borderRadius: '12px' }}
              >
                {accounts.map((acc) => (
                  <MenuItem key={acc.ACCOUNT_ID} value={acc.ACCOUNT_ID}>
                    {acc.ACCOUNT_NUMBER} ({acc.CUSTOMER_NAME}) - Bal: ${acc.BALANCE.toLocaleString()}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              label="Installment Amount ($)"
              type="number"
              inputProps={{ min: "0.01", step: "0.01" }}
              value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)}
              variant="outlined"
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleClosePay} sx={{ textTransform: 'none', color: '#64748B', fontWeight: 700 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={payLoading}
              sx={{ textTransform: 'none', borderRadius: '12px', px: 3, fontWeight: 700, bgcolor: '#2563EB' }}
            >
              {payLoading ? <CircularProgress size={20} color="inherit" /> : 'Post Payment'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Loans;
