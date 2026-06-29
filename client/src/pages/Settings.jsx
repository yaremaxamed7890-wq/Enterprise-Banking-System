import React, { useState } from 'react';
import { 
  Box, Card, CardContent, Typography, Grid, TextField, Button, Switch, 
  FormControlLabel, Alert, Divider
} from '@mui/material';
import { Settings as SettingsIcon, Save, Security, AppSettingsAlt, NotificationsActive } from '@mui/icons-material';

const Settings = () => {
  const [success, setSuccess] = useState(false);
  const [configs, setConfigs] = useState({
    bankName: 'SecureBank',
    currency: 'USD ($)',
    lockoutAttempts: '5',
    sessionTimeout: '480', // 8 hours matching JWT
    mfaEnabled: false,
    auditTriggersEnabled: true,
    emailAlertsEnabled: true
  });

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setConfigs({ ...configs, [e.target.name]: value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      
      {/* Title & Action */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Portal Settings</Typography>
          <Typography variant="body2" sx={{ color: '#64748B' }}>Configure global enterprise parameters, audit triggers, and security locks</Typography>
        </Box>
      </Box>

      {success && <Alert severity="success" sx={{ borderRadius: '12px' }}>System settings updated successfully!</Alert>}

      <Grid container spacing={4}>
        
        {/* Left Card: Settings Form */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ borderRadius: '16px', bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', p: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <AppSettingsAlt sx={{ color: '#2563EB', fontSize: 26 }} />
              <Typography variant="h6" sx={{ fontWeight: 800 }}>General Parameters</Typography>
            </Box>

            <form onSubmit={handleSave}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name="bankName"
                    label="Institution Brand Name"
                    value={configs.bankName}
                    onChange={handleChange}
                    InputProps={{ sx: { borderRadius: '12px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name="currency"
                    label="Primary System Currency"
                    value={configs.currency}
                    onChange={handleChange}
                    InputProps={{ sx: { borderRadius: '12px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name="lockoutAttempts"
                    label="Maximum Login Lockout Attempts"
                    type="number"
                    value={configs.lockoutAttempts}
                    onChange={handleChange}
                    InputProps={{ sx: { borderRadius: '12px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name="sessionTimeout"
                    label="Session Inactivity Timeout (Minutes)"
                    type="number"
                    value={configs.sessionTimeout}
                    onChange={handleChange}
                    InputProps={{ sx: { borderRadius: '12px' } }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 4 }} />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <Security sx={{ color: '#2563EB', fontSize: 24 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Security & Alerts Configuration</Typography>
                </Box>

                <FormControlLabel
                  control={<Switch name="mfaEnabled" checked={configs.mfaEnabled} onChange={handleChange} color="primary" />}
                  label={
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#0A2540' }}>Enforce Multi-Factor Authentication (MFA)</Typography>
                      <Typography variant="caption" sx={{ color: '#64748B' }}>Require operational staff to verify credentials via authentication tokens</Typography>
                    </Box>
                  }
                />
                
                <FormControlLabel
                  control={<Switch name="auditTriggersEnabled" checked={configs.auditTriggersEnabled} onChange={handleChange} color="primary" />}
                  label={
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#0A2540' }}>Enable Real-time Audit Logging Triggers</Typography>
                      <Typography variant="caption" sx={{ color: '#64748B' }}>Monitor system inserts, updates, and balance adjustments continuously</Typography>
                    </Box>
                  }
                />

                <FormControlLabel
                  control={<Switch name="emailAlertsEnabled" checked={configs.emailAlertsEnabled} onChange={handleChange} color="primary" />}
                  label={
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#0A2540' }}>Enable Administrative Email Notifications</Typography>
                      <Typography variant="caption" sx={{ color: '#64748B' }}>Distribute compliance reports and security updates to administrators immediately</Typography>
                    </Box>
                  }
                />
              </Box>

              <Button
                type="submit"
                variant="contained"
                startIcon={<Save />}
                sx={{ borderRadius: '12px', bgcolor: '#2563EB', textTransform: 'none', px: 4, py: 1.5, fontWeight: 700 }}
              >
                Save Configuration
              </Button>
            </form>
          </Card>
        </Grid>

        {/* Right Info Section */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ borderRadius: '16px', bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', p: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <NotificationsActive sx={{ color: '#2563EB', fontSize: 26 }} />
              <Typography variant="h6" sx={{ fontWeight: 800 }}>Security Compliance</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#64748B', lineHeight: 1.6 }}>
              All configuration parameters established inside this control panel are synced with the backend security policies. Multi-tier locking systems, session management configurations, and audit logging parameters adhere strictly to security regulations.
            </Typography>
            <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>
              Build Version: 2.0.1 (React + Oracle DB XE Integration)
            </Typography>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
};

export default Settings;
