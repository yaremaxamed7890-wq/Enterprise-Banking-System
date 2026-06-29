import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, Button, CircularProgress, Alert, Grid, List, ListItem, 
  ListItemButton, ListItemText, MenuItem, Select, FormControl, InputLabel, Chip
} from '@mui/material';
import { Download, BarChart as ChartIcon, TableChart, CalendarMonth } from '@mui/icons-material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Reports = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('May 2026');

  const reportEndpoints = [
    { title: 'Customer Report', endpoint: '/reports/customers', headers: ['ID', 'Full Name', 'Email', 'Phone', 'Status', 'Registered At', 'Accounts Count', 'Active Loans'] },
    { title: 'Account Report', endpoint: '/reports/accounts', headers: ['ID', 'Customer ID', 'Account Number', 'Type', 'Balance', 'Status', 'Opened Date'] },
    { title: 'Transaction Report', endpoint: '/reports/transactions', headers: ['ID', 'Account ID', 'Account Number', 'Receiver Account', 'Type', 'Amount', 'Reference', 'Description', 'Timestamp'] },
    { title: 'Loan Report', endpoint: '/reports/loans', headers: ['ID', 'Customer ID', 'Borrower Name', 'Type', 'Principal', 'Interest Rate', 'Debt Outstanding', 'Disbursement Date', 'Due Date', 'Status'] }
  ];

  const fetchReport = async (tabIndex) => {
    try {
      setLoading(true);
      setError('');
      setReportData([]);
      const res = await api.get(reportEndpoints[tabIndex].endpoint);
      if (res.success) {
        setReportData(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to compile report.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(activeTab);
  }, [activeTab]);

  const handleExportCSV = () => {
    if (reportData.length === 0) return;
    
    const headers = reportEndpoints[activeTab].headers;
    const csvRows = [];
    csvRows.push(headers.join(',')); // Header row

    reportData.forEach((row) => {
      const values = Object.values(row).map((val) => {
        if (val === null || val === undefined) return '';
        const strVal = typeof val === 'object' ? JSON.stringify(val) : String(val);
        return strVal.includes(',') ? `"${strVal.replace(/"/g, '""')}"` : strVal;
      });
      csvRows.push(values.join(','));
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${reportEndpoints[activeTab].title.toLowerCase().replace(/ /g, '_')}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Monthly deposit chart mock values matching reference image visuals
  const barChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
    datasets: [
      {
        label: 'Monthly Deposits Volume ($)',
        data: [420000, 310000, 680000, 520000, 390000],
        backgroundColor: '#2563EB',
        borderRadius: 8,
        barThickness: 32
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { grid: { color: '#F1F5F9' } },
      x: { grid: { display: false } }
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Reports</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Dashboard &gt; Reports</Typography>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ borderRadius: '12px' }}>{error}</Alert>}

      <Grid container spacing={4}>
        
        {/* Left Side: Available Reports Selection List */}
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF', p: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0A2540', px: 2, mb: 1.5 }}>
              Available Reports
            </Typography>
            <List>
              {reportEndpoints.map((rep, idx) => (
                <ListItem key={rep.title} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    selected={activeTab === idx}
                    onClick={() => setActiveTab(idx)}
                    sx={{
                      borderRadius: '10px',
                      '&.Mui-selected': {
                        bgcolor: 'rgba(37, 99, 235, 0.1)',
                        color: '#2563EB',
                        '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.15)' }
                      }
                    }}
                  >
                    <ListItemText 
                      primary={rep.title} 
                      primaryTypographyProps={{ fontSize: '13.5px', fontWeight: activeTab === idx ? 800 : 600 }} 
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Card>
        </Grid>

        {/* Right Side: Compiled Table & Analytics Charts */}
        <Grid item xs={12} md={9}>
          <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF', p: 3, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            
            {/* Header controls inside reporting sheet */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0A2540' }}>
                {reportEndpoints[activeTab].title} Detailed Log
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <FormControl size="small" sx={{ minWidth: 140 }}>
                  <Select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    sx={{ borderRadius: '8px', fontSize: '13px', fontWeight: 600 }}
                  >
                    <MenuItem value="May 2026">May 2026</MenuItem>
                    <MenuItem value="June 2026">June 2026</MenuItem>
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  onClick={handleExportCSV}
                  disabled={loading || reportData.length === 0}
                  startIcon={<Download />}
                  sx={{ borderRadius: '8px', bgcolor: '#2563EB', textTransform: 'none', fontWeight: 700 }}
                >
                  Export CSV
                </Button>
              </Box>
            </Box>

            {/* Display Analytics Bar Graph for Deposits/Transactions report to match mockup visual */}
            {activeTab === 2 && (
              <Box sx={{ bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', p: 3.5 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0A2540', mb: 2 }}>
                  Monthly Deposit Report Volume Summary
                </Typography>
                <Box sx={{ height: 220 }}>
                  <Bar data={barChartData} options={barChartOptions} />
                </Box>
              </Box>
            )}

            {/* Reporting Table */}
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                <CircularProgress />
              </Box>
            ) : reportData.length === 0 ? (
              <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>
                No records compiled for this reporting query range.
              </Box>
            ) : (
              <TableContainer component={Paper} elevation={0} sx={{ maxHeight: 440 }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {reportEndpoints[activeTab].headers.map((header) => (
                        <TableCell key={header} sx={{ fontWeight: 800, bgcolor: '#F8FAFC' }}>{header}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {reportData.map((row, idx) => (
                      <TableRow key={idx} hover>
                        {Object.keys(row).map((key) => {
                          let val = row[key];
                          if (val !== null && typeof val === 'object' && val.val !== undefined) {
                            val = val.val;
                          }
                          if (typeof val === 'number') {
                            if (key.toLowerCase().includes('balance') || key.toLowerCase().includes('amount') || key.toLowerCase().includes('principal') || key.toLowerCase().includes('paid') || key.toLowerCase().includes('revenue')) {
                              return <TableCell key={key} sx={{ fontWeight: 700, color: '#0A2540' }}>${val.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>;
                            }
                            return <TableCell key={key}>{val}</TableCell>;
                          }
                          
                          if (val === 'ACTIVE' || val === 'APPROVED' || val === 'PAID') {
                            return (
                              <TableCell key={key}>
                                <Chip label={val} color="success" size="small" sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} />
                              </TableCell>
                            );
                          }
                          if (val === 'CLOSED' || val === 'SUSPENDED' || val === 'REJECTED') {
                            return (
                              <TableCell key={key}>
                                <Chip label={val} color="error" size="small" sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} />
                              </TableCell>
                            );
                          }
                          
                          return <TableCell key={key}>{val ? String(val) : '-'}</TableCell>;
                        })}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
};

export default Reports;
