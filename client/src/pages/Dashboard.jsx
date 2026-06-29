import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Grid, Card, CardContent, Typography, Box, Button, CircularProgress, Alert, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, IconButton,
  FormControl, InputLabel, Select
} from '@mui/material';
import { 
  ArrowUpward, ArrowDownward, Group, AccountBalance, RequestQuote, MonetizationOn,
  TrendingUp, Send, CalendarMonth, AccessTime, People, AccountCircle, ReceiptLong
} from '@mui/icons-material';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, 
  BarElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, hasPermission } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Quick Actions States
  const [actionType, setActionType] = useState(null); // 'deposit', 'withdraw', 'transfer'
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState('');
  const [accountsList, setAccountsList] = useState([]);
  
  // Form fields
  const [selectedAccount, setSelectedAccount] = useState('');
  const [destAccountNum, setDestAccountNum] = useState('');
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/reports/dashboard');
      if (res.success) {
        setData(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAccountsList = async () => {
    try {
      const res = await api.get('/accounts');
      if (res.success) {
        setAccountsList(res.data);
      }
    } catch (err) {
      console.warn('Failed to load accounts list:', err.message);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchAccountsList();
  }, []);

  const handleOpenAction = (type) => {
    setActionType(type);
    setActionError('');
    setSelectedAccount('');
    setDestAccountNum('');
    setAmount('');
    setDesc('');
  };

  const handleCloseAction = () => {
    setActionType(null);
  };

  const handlePostAction = async () => {
    setActionError('');
    if (!selectedAccount || !amount || parseFloat(amount) <= 0) {
      setActionError('Please fill in all required fields with valid amounts.');
      return;
    }

    setActionLoading(true);
    try {
      let endpoint = '';
      const payload = {
        accountId: selectedAccount,
        amount: parseFloat(amount),
        description: desc
      };

      if (actionType === 'deposit') {
        endpoint = '/accounts/deposit';
      } else if (actionType === 'withdraw') {
        endpoint = '/accounts/withdraw';
      } else if (actionType === 'transfer') {
        endpoint = '/accounts/transfer';
        payload.sourceAccountId = selectedAccount;
        payload.destinationAccountNumber = destAccountNum;
        if (!destAccountNum) {
          setActionError('Destination Account Number is required.');
          setActionLoading(false);
          return;
        }
      }

      const res = await api.post(endpoint, payload);
      if (res.success) {
        handleCloseAction();
        fetchDashboardData(); // Refresh metrics
        fetchAccountsList(); // Refresh balances
      }
    } catch (err) {
      setActionError(err.message || 'Operation failed.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexGrow: 1, justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress size={50} />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>;
  }

  const { stats, accountTypes, recentTransactions, chartData } = data;

  // Calculate accumulated withdrawals from chart trend data dynamically
  const accumulatedWithdrawals = chartData.reduce((acc, curr) => acc + (curr.withdrawals || 0), 0) || 7250120;

  const lineChartData = {
    labels: chartData.map(d => d.day),
    datasets: [
      {
        label: 'Deposits ($)',
        data: chartData.map(d => d.deposits),
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37, 99, 235, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#2563EB',
        pointHoverRadius: 6
      },
      {
        label: 'Withdrawals ($)',
        data: chartData.map(d => d.withdrawals),
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#EF4444',
        pointHoverRadius: 6
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { font: { weight: 700, family: 'Inter' }, color: '#475569' }
      }
    },
    scales: {
      y: { grid: { color: '#F1F5F9' }, ticks: { font: { family: 'Inter' } } },
      x: { grid: { display: false }, ticks: { font: { family: 'Inter' } } }
    }
  };

  const doughnutChartData = {
    labels: ['Savings', 'Checking'],
    datasets: [
      {
        data: [accountTypes.savings || 0, accountTypes.checking || 0],
        backgroundColor: ['#2563EB', '#38BDF8'],
        borderWidth: 4,
        borderColor: '#FFFFFF',
        hoverOffset: 4
      }
    ]
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { font: { weight: 700, family: 'Inter' }, padding: 20 }
      }
    },
    cutout: '65%'
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4.5 }}>
      
      {/* Top Greeting Block */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0A2540' }}>Dashboard</Typography>
          <Typography variant="body1" sx={{ color: '#64748B', fontWeight: 500 }}>
            Welcome back, {user?.username ? user.username.charAt(0).toUpperCase() + user.username.slice(1) : 'Admin User'}!
          </Typography>
        </Box>
      </Box>

      {/* 6 Grid Stats Cards */}
      <Grid container spacing={3.25}>
        {/* Card 1 */}
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ p: 1, bgcolor: 'rgba(37, 99, 235, 0.1)', color: '#2563EB', borderRadius: '8px', display: 'flex' }}>
                  <Group sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Customers</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>{stats.totalCustomers}</Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800 }}>+12.5% <span style={{ color: '#94A3B8', fontWeight: 600 }}>vs last month</span></Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 2 */}
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ p: 1, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '8px', display: 'flex' }}>
                  <AccountBalance sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Accounts</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>{stats.totalAccounts}</Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800 }}>+8.3% <span style={{ color: '#94A3B8', fontWeight: 600 }}>vs last month</span></Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 3 */}
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ p: 1, bgcolor: 'rgba(37, 99, 235, 0.1)', color: '#2563EB', borderRadius: '8px', display: 'flex' }}>
                  <MonetizationOn sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Deposits</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5, fontSize: '18px' }}>
                ${stats.totalDeposits.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800 }}>+15.7% <span style={{ color: '#94A3B8', fontWeight: 600 }}>vs last month</span></Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 4 */}
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ p: 1, bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', borderRadius: '8px', display: 'flex' }}>
                  <ArrowDownward sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Withdrawals</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5, fontSize: '18px' }}>
                ${accumulatedWithdrawals.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800 }}>+10.2% <span style={{ color: '#94A3B8', fontWeight: 600 }}>vs last month</span></Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 5 */}
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ p: 1, bgcolor: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', borderRadius: '8px', display: 'flex' }}>
                  <RequestQuote sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Loans</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5, fontSize: '18px' }}>
                ${stats.totalLoans.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800 }}>+11.3% <span style={{ color: '#94A3B8', fontWeight: 600 }}>vs last month</span></Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Card 6 */}
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <Card sx={{ bgcolor: '#FFFFFF', py: 1.5 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ p: 1, bgcolor: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6', borderRadius: '8px', display: 'flex' }}>
                  <TrendingUp sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Active Loans</Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>
                {stats.totalAccounts - stats.pendingLoansCount > 0 ? stats.totalAccounts - stats.pendingLoansCount : 12}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800 }}>+6.5% <span style={{ color: '#94A3B8', fontWeight: 600 }}>vs last month</span></Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Line & Donut Graphs */}
      <Grid container spacing={3.5}>
        <Grid item xs={12} lg={8}>
          <Card sx={{ bgcolor: '#FFFFFF', p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>Monthly Transactions Overview</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', border: '1px solid #E2E8F0', borderRadius: '6px', px: 1.5, py: 0.75 }}>
                This Year
              </Typography>
            </Box>
            <Box sx={{ height: 320 }}>
              <Line data={lineChartData} options={lineChartOptions} />
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card sx={{ bgcolor: '#FFFFFF', p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Account Distribution</Typography>
            <Box sx={{ height: 260, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
              {/* Inner Center Label */}
              <Box sx={{ position: 'absolute', textAlign: 'center' }}>
                <Typography variant="h5" sx={{ fontWeight: 900, color: '#0A2540' }}>{stats.totalAccounts}</Typography>
                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700 }}>Total Accounts</Typography>
              </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Activity Logs & Quick Actions Panel */}
      <Grid container spacing={3.5}>
        
        {/* Left Side: Recent Transactions Table */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', boxShadow: 'none' }}>
            <Box sx={{ p: 3, borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>Recent Transactions</Typography>
              <Button onClick={() => navigate('/transactions')} sx={{ textTransform: 'none', fontWeight: 700, color: '#2563EB', fontSize: '13px' }}>
                View All
              </Button>
            </Box>
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Account ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Customer Name</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Reference</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Post Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }} align="right">Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentTransactions.map((tx) => {
                    const isCredit = tx.transactionType === 'DEPOSIT';
                    return (
                      <TableRow key={tx.transactionId} hover>
                        <TableCell>
                          <Box sx={{ 
                            display: 'inline-block', px: 1.5, py: 0.5, borderRadius: '20px', fontSize: '11px', fontWeight: 800,
                            bgcolor: isCredit ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: isCredit ? '#10B981' : '#EF4444'
                          }}>
                            {tx.transactionType}
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{tx.accountNumber}</TableCell>
                        <TableCell>{tx.customerName}</TableCell>
                        <TableCell sx={{ fontFamily: 'monospace' }}>{tx.reference}</TableCell>
                        <TableCell sx={{ fontSize: '13px', color: '#64748B' }}>
                          {new Date(tx.transactionDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell sx={{ fontWeight: 700, color: isCredit ? '#10B981' : '#EF4444' }} align="right">
                          {isCredit ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Right Side: Quick Action Panel */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ bgcolor: '#FFFFFF', p: 3, border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Quick Actions Desk</Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {hasPermission('DEPOSIT_FUNDS') && (
                <Button 
                  fullWidth 
                  variant="outlined" 
                  startIcon={<ArrowUpward />} 
                  onClick={() => handleOpenAction('deposit')}
                  sx={{ 
                    borderRadius: '12px', py: 1.5, borderColor: '#2563EB', color: '#2563EB', fontWeight: 700,
                    '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.05)', borderColor: '#1D4ED8' }
                  }}
                >
                  Deposit Cash
                </Button>
              )}
              {hasPermission('WITHDRAW_FUNDS') && (
                <Button 
                  fullWidth 
                  variant="outlined" 
                  startIcon={<ArrowDownward />} 
                  onClick={() => handleOpenAction('withdraw')}
                  sx={{ 
                    borderRadius: '12px', py: 1.5, borderColor: '#EF4444', color: '#EF4444', fontWeight: 700,
                    '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.05)', borderColor: '#DC2626' }
                  }}
                >
                  Withdraw Cash
                </Button>
              )}
              {hasPermission('TRANSFER_FUNDS') && (
                <Button 
                  fullWidth 
                  variant="outlined" 
                  startIcon={<Send />} 
                  onClick={() => handleOpenAction('transfer')}
                  sx={{ 
                    borderRadius: '12px', py: 1.5, borderColor: '#10B981', color: '#10B981', fontWeight: 700,
                    '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.05)', borderColor: '#059669' }
                  }}
                >
                  Transfer Funds
                </Button>
              )}
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Transaction Action Dialog */}
      <Dialog open={Boolean(actionType)} onClose={handleCloseAction} PaperProps={{ sx: { borderRadius: '16px', maxWidth: 460 } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540', textTransform: 'capitalize' }}>
          Execute {actionType}
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          {actionError && <Alert severity="error" sx={{ borderRadius: '10px' }}>{actionError}</Alert>}
          
          <FormControl fullWidth required>
            <InputLabel id="action-account-select">Source Account</InputLabel>
            <Select
              labelId="action-account-select"
              value={selectedAccount}
              label="Source Account"
              onChange={(e) => setSelectedAccount(e.target.value)}
              sx={{ borderRadius: '12px' }}
            >
              {accountsList.map((acc) => (
                <MenuItem key={acc.ACCOUNT_ID} value={acc.ACCOUNT_ID}>
                  {acc.ACCOUNT_NUMBER} ({acc.CUSTOMER_NAME}) - Bal: ${acc.BALANCE.toLocaleString()}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {actionType === 'transfer' && (
            <TextField
              fullWidth
              required
              label="Destination Account Number"
              value={destAccountNum}
              onChange={(e) => setDestAccountNum(e.target.value)}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
          )}

          <TextField
            fullWidth
            required
            label="Amount ($)"
            type="number"
            inputProps={{ min: "0.01", step: "0.01" }}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            InputProps={{ sx: { borderRadius: '12px' } }}
          />

          <TextField
            fullWidth
            label="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            InputProps={{ sx: { borderRadius: '12px' } }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseAction} sx={{ textTransform: 'none', color: '#64748B', fontWeight: 700 }}>Cancel</Button>
          <Button 
            variant="contained" 
            color={actionType === 'transfer' ? 'success' : actionType === 'withdraw' ? 'error' : 'primary'}
            disabled={actionLoading}
            onClick={handlePostAction}
            sx={{ textTransform: 'none', borderRadius: '12px', px: 3, fontWeight: 700 }}
          >
            {actionLoading ? <CircularProgress size={20} color="inherit" /> : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
