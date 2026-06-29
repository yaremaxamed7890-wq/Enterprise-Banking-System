import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, CircularProgress, Alert, TextField, Grid, MenuItem, Button, Chip
} from '@mui/material';
import { Download, SwapHoriz, FilterList } from '@mui/icons-material';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState('');

  const fetchTransactions = async (accountId = '') => {
    try {
      setLoading(true);
      const url = accountId ? `/transactions?account_id=${accountId}` : '/transactions';
      const res = await api.get(url);
      if (res.success) {
        setTransactions(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch transaction logs.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAccounts = async () => {
    try {
      const res = await api.get('/accounts');
      if (res.success) {
        setAccounts(res.data);
      }
    } catch (err) {
      console.warn('Failed to load accounts filter list:', err.message);
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchAccounts();
  }, []);

  const handleAccountChange = (e) => {
    const val = e.target.value;
    setSelectedAccountId(val);
    fetchTransactions(val);
  };

  const handleExportCSV = () => {
    if (transactions.length === 0) return;
    const headers = ['Transaction ID', 'Reference', 'Source Account', 'Target Account', 'Type', 'Amount', 'Description', 'Timestamp'];
    const csvRows = [headers.join(',')];
    transactions.forEach(t => {
      csvRows.push([
        t.TRANSACTION_ID,
        `"${t.REFERENCE}"`,
        `"${t.SOURCE_ACCOUNT}"`,
        t.TARGET_ACCOUNT || '-',
        t.TRANSACTION_TYPE,
        t.AMOUNT || 0,
        `"${t.DESCRIPTION || ''}"`,
        t.TRANSACTION_DATE
      ].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `transactions_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Transactions</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Dashboard &gt; Transactions</Typography>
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
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}

      {/* Filter and Table Card */}
      <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF' }}>
        
        {/* Filters Top Section */}
        <Box sx={{ p: 3, borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: 2 }}>
          <FilterList sx={{ color: '#94A3B8' }} />
          <TextField
            select
            value={selectedAccountId}
            onChange={handleAccountChange}
            variant="outlined"
            placeholder="Filter by Bank Account"
            sx={{ minWidth: 260 }}
            InputProps={{ sx: { borderRadius: '12px', height: '48px', bgcolor: '#F8FAFC' } }}
          >
            <MenuItem value="">Show All Accounts</MenuItem>
            {accounts.map((acc) => (
              <MenuItem key={acc.ACCOUNT_ID} value={acc.ACCOUNT_ID}>
                {acc.ACCOUNT_NUMBER} ({acc.CUSTOMER_NAME})
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : transactions.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No transaction history found.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Transaction ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Reference</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Source Account</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Target Account</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Timestamp</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.map((tx) => {
                  const isCredit = tx.TRANSACTION_TYPE === 'DEPOSIT';
                  const isDebit = tx.TRANSACTION_TYPE === 'WITHDRAWAL';
                  return (
                    <TableRow key={tx.TRANSACTION_ID} hover>
                      <TableCell sx={{ fontWeight: 600 }}>TXN-{tx.TRANSACTION_ID.toString().padStart(4, '0')}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#0F172A', fontFamily: 'monospace' }}>{tx.REFERENCE}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{tx.SOURCE_ACCOUNT}</TableCell>
                      <TableCell>{tx.TARGET_ACCOUNT || '-'}</TableCell>
                      <TableCell>
                        <Chip 
                          label={tx.TRANSACTION_TYPE} 
                          color={isCredit ? 'success' : isDebit ? 'error' : 'secondary'} 
                          size="small" 
                          sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} 
                        />
                      </TableCell>
                      <TableCell sx={{ color: '#64748B', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {tx.DESCRIPTION || '-'}
                      </TableCell>
                      <TableCell sx={{ fontSize: '13px', color: '#64748B' }}>
                        {new Date(tx.TRANSACTION_DATE).toLocaleString()}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 800, color: isCredit ? '#10B981' : '#EF4444', fontSize: '15px' }} align="right">
                        {isCredit ? '+' : '-'}${tx.AMOUNT.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </Box>
  );
};

export default Transactions;
