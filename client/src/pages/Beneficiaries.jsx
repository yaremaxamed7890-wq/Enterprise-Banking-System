import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Box, Card, CardContent, Typography, Grid, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Button, TextField, Dialog, 
  DialogTitle, DialogContent, DialogActions, Select, MenuItem, InputLabel, 
  FormControl, Alert, CircularProgress, IconButton
} from '@mui/material';
import { GroupAdd, PersonAddAlt, DeleteOutline, AccountBalance, LibraryBooks } from '@mui/icons-material';

const Beneficiaries = () => {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    customerId: '',
    name: '',
    accountNumber: '',
    bankName: 'SecureBank',
    routingNumber: '123456789'
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Load customers for linking
      const custRes = await api.get('/customers');
      if (custRes.success) {
        setCustomers(custRes.data);
      }

      // Read beneficiaries from localStorage (simulating DB local persistence)
      const stored = localStorage.getItem('banking_beneficiaries');
      if (stored) {
        setBeneficiaries(JSON.parse(stored));
      } else {
        // Fallback seed data if empty
        const initialSeeds = [
          { id: 1, customerId: 1, customerName: 'Alice Smith', name: 'John Miller', accountNumber: '1000000010', bankName: 'Chase Bank', routingNumber: '021000021', date: '6/29/2026' },
          { id: 2, customerId: 2, customerName: 'Bob Jones', name: 'Sarah Connor', accountNumber: '1000000012', bankName: 'Bank of America', routingNumber: '021000032', date: '6/29/2026' }
        ];
        localStorage.setItem('banking_beneficiaries', JSON.stringify(initialSeeds));
        setBeneficiaries(initialSeeds);
      }
    } catch (err) {
      setError(err.message || 'Failed to initialize beneficiaries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpen = () => {
    setOpen(true);
    setFormData({ customerId: '', name: '', accountNumber: '', bankName: 'SecureBank', routingNumber: '123456789' });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.customerId || !formData.name || !formData.accountNumber) return;

    const matchedCustomer = customers.find(c => c.CUSTOMER_ID === parseInt(formData.customerId));
    const newBeneficiary = {
      id: Date.now(),
      customerId: parseInt(formData.customerId),
      customerName: matchedCustomer ? matchedCustomer.FULL_NAME : 'Unknown Customer',
      name: formData.name,
      accountNumber: formData.accountNumber,
      bankName: formData.bankName,
      routingNumber: formData.routingNumber,
      date: new Date().toLocaleDateString()
    };

    const updated = [...beneficiaries, newBeneficiary];
    setBeneficiaries(updated);
    localStorage.setItem('banking_beneficiaries', JSON.stringify(updated));
    handleClose();
  };

  const handleDelete = (id) => {
    const updated = beneficiaries.filter(b => b.id !== id);
    setBeneficiaries(updated);
    localStorage.setItem('banking_beneficiaries', JSON.stringify(updated));
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Title & Action */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Registered Beneficiaries</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Link third-party accounts for outbound payments and transfers</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<PersonAddAlt />} 
          onClick={handleOpen}
          sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', px: 3, py: 1.25, fontWeight: 700 }}
        >
          Add Beneficiary
        </Button>
      </Box>

      {/* Stats Widgets */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#FFFFFF', borderRadius: '16px' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(56, 189, 248, 0.1)', color: '#0284C7', borderRadius: '12px' }}>
                <GroupAdd sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600 }}>Active Beneficiaries</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>{beneficiaries.length}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#FFFFFF', borderRadius: '16px' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10B981', borderRadius: '12px' }}>
                <AccountBalance sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600 }}>SecureBank Targets</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
                  {beneficiaries.filter(b => b.bankName.toLowerCase().includes('secure')).length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#FFFFFF', borderRadius: '16px' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 3 }}>
              <Box sx={{ p: 1.5, bgcolor: 'rgba(99, 102, 241, 0.1)', color: '#6366F1', borderRadius: '12px' }}>
                <LibraryBooks sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600 }}>External Institutions</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
                  {beneficiaries.filter(b => !b.bankName.toLowerCase().includes('secure')).length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Grid Table */}
      <Card sx={{ borderRadius: '16px', bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', boxShadow: 'none' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}><CircularProgress /></Box>
        ) : beneficiaries.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>No registered beneficiaries found.</Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Linked Customer</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Beneficiary Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Account Number</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Destination Bank</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Routing Number</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Date Registered</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {beneficiaries.map((ben) => (
                  <TableRow key={ben.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{ben.customerName} (ID: {ben.customerId})</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0A2540' }}>{ben.name}</TableCell>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 600 }}>{ben.accountNumber}</TableCell>
                    <TableCell>{ben.bankName}</TableCell>
                    <TableCell sx={{ fontFamily: 'monospace' }}>{ben.routingNumber}</TableCell>
                    <TableCell>{ben.date}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleDelete(ben.id)} color="error" size="small">
                        <DeleteOutline />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* Register Beneficiary Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Add Transfer Beneficiary</DialogTitle>
        <form onSubmit={handleAdd}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            
            <FormControl fullWidth required>
              <InputLabel id="cust-select-label">Select Source Customer Profile</InputLabel>
              <Select
                labelId="cust-select-label"
                name="customerId"
                value={formData.customerId}
                label="Select Source Customer Profile"
                onChange={handleChange}
                sx={{ borderRadius: '12px' }}
              >
                {customers.map(cust => (
                  <MenuItem key={cust.CUSTOMER_ID} value={cust.CUSTOMER_ID}>
                    {cust.FULL_NAME} (ID: {cust.CUSTOMER_ID})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              name="name"
              label="Beneficiary Full Name"
              value={formData.name}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <TextField
              fullWidth
              required
              name="accountNumber"
              label="Beneficiary Bank Account Number"
              value={formData.accountNumber}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <TextField
              fullWidth
              required
              name="bankName"
              label="Destination Bank Name"
              value={formData.bankName}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <TextField
              fullWidth
              required
              name="routingNumber"
              label="Routing Transit Number (9 Digits)"
              inputProps={{ maxLength: 9 }}
              value={formData.routingNumber}
              onChange={handleChange}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose} sx={{ color: '#64748B', fontWeight: 700 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              sx={{ borderRadius: '12px', px: 3, bgcolor: '#2563EB', fontWeight: 700 }}
            >
              Add Beneficiary
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Beneficiaries;
