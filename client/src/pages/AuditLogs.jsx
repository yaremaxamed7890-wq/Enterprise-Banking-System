import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, CircularProgress, Alert, Button, Chip
} from '@mui/material';
import { Download, History } from '@mui/icons-material';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/reports/audit');
      if (res.success) {
        setLogs(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch audit log ledger.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleExportCSV = () => {
    if (logs.length === 0) return;
    const headers = ['Audit ID', 'Operator', 'Action', 'Table Affected', 'Prior State', 'Modified State', 'IP Address', 'Timestamp'];
    const csvRows = [headers.join(',')];
    logs.forEach(l => {
      csvRows.push([
        l.audit_id,
        `"${l.operator || 'System'}"`,
        l.action,
        l.table_name,
        `"${(l.old_value || '').replace(/"/g, '""')}"`,
        `"${(l.new_value || '').replace(/"/g, '""')}"`,
        l.ip_address,
        l.created_at
      ].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `security_audit_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatState = (stateStr, tableName) => {
    if (!stateStr || stateStr === '-' || stateStr === 'PENDING') return stateStr || '-';
    
    if (!stateStr.includes(':')) {
      return stateStr;
    }

    const parts = {};
    stateStr.split(';').forEach(part => {
      const idx = part.indexOf(':');
      if (idx !== -1) {
        const k = part.substring(0, idx).trim().toLowerCase();
        const v = part.substring(idx + 1).trim();
        parts[k] = v;
      }
    });

    if (tableName === 'Customers') {
      return (
        <Box sx={{ fontSize: '11px', lineHeight: 1.5, color: '#475569' }}>
          <div><strong>Name:</strong> {parts.name || '-'}</div>
          <div><strong>Email:</strong> {parts.email || '-'}</div>
          <div><strong>Status:</strong> {parts.status || '-'}</div>
        </Box>
      );
    }

    if (tableName === 'Accounts') {
      const formattedBal = parts.bal && !isNaN(parts.bal)
        ? `$${parseFloat(parts.bal).toLocaleString(undefined, { minimumFractionDigits: 2 })}`
        : parts.bal || '-';
      return (
        <Box sx={{ fontSize: '11px', lineHeight: 1.5, color: '#475569' }}>
          <div><strong>Account No:</strong> {parts.num || '-'}</div>
          <div><strong>Type:</strong> {parts.type || '-'}</div>
          <div><strong>Balance:</strong> {formattedBal}</div>
          <div><strong>Status:</strong> {parts.status || '-'}</div>
        </Box>
      );
    }

    if (tableName === 'Loans') {
      const formattedAmt = parts.amt && !isNaN(parts.amt)
        ? `$${parseFloat(parts.amt).toLocaleString(undefined, { minimumFractionDigits: 2 })}`
        : parts.amt || '-';
      return (
        <Box sx={{ fontSize: '11px', lineHeight: 1.5, color: '#475569' }}>
          <div><strong>Type:</strong> {parts.type || '-'}</div>
          <div><strong>Amount:</strong> {formattedAmt}</div>
          <div><strong>Status:</strong> {parts.status || '-'}</div>
        </Box>
      );
    }

    return stateStr;
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Audit Logs</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Dashboard &gt; Audit Logs</Typography>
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

      {/* Audit Logs Table Card */}
      <Card sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: 'none', bgcolor: '#FFFFFF' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : logs.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No security audit trail events captured.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Audit ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Table Affected</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Prior State</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Modified State</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>IP Address</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Timestamp</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.audit_id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>AUD-{log.audit_id.toString().padStart(4, '0')}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0F172A' }}>{log.operator || 'System'}</TableCell>
                    <TableCell>
                      <Chip 
                        label={log.action} 
                        color={
                          (log.action || '').includes('DELETE') ? 'error' : 
                          (log.action || '').includes('UPDATE') ? 'warning' : 'primary'
                        }
                        size="small" 
                        sx={{ fontWeight: 800, borderRadius: '6px', fontSize: '11px' }} 
                      />
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#475569' }}>{log.table_name}</TableCell>
                    <TableCell sx={{ py: 1.5 }}>
                      {formatState(log.old_value, log.table_name)}
                    </TableCell>
                    <TableCell sx={{ py: 1.5 }}>
                      {formatState(log.new_value, log.table_name)}
                    </TableCell>
                    <TableCell sx={{ color: '#64748B', fontFamily: 'monospace' }}>
                      {log.ip_address === '::1' || log.ip_address === '127.0.0.1' ? 'Localhost' : log.ip_address}
                    </TableCell>
                    <TableCell sx={{ fontSize: '13px', color: '#64748B' }}>
                      {log.created_at ? new Date(log.created_at).toLocaleString() : '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </Box>
  );
};

export default AuditLogs;
