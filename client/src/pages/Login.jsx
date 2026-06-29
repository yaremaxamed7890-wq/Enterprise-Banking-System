import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import { 
  Box, Button, TextField, Typography, Alert, CircularProgress, Grid, 
  Checkbox, FormControlLabel, InputAdornment, Link,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import { LockOutlined, PersonOutline, AccountBalance, Google, AlternateEmail } from '@mui/icons-material';

const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot password state
  const [openForgot, setOpenForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [forgotError, setForgotError] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess('');
    setForgotLoading(true);

    setTimeout(() => {
      const trimmed = forgotEmail.trim().toLowerCase();
      if (!trimmed) {
        setForgotError('Please enter a username or email.');
        setForgotLoading(false);
        return;
      }

      if (trimmed === 'admin' || trimmed === 'admin@securebank.com') {
        setForgotSuccess('A password reset link has been dispatched to: admin@securebank.com');
        console.log('[SecureBank Security Service] Email Dispatched:\nTo: admin@securebank.com\nSubject: Password Reset Request\nReset Link: http://localhost:3000/reset-password?user=admin&token=mocked_reset_token_admin');
      } else if (trimmed === 'manager' || trimmed === 'manager@securebank.com') {
        setForgotSuccess('A password reset link has been dispatched to: manager@securebank.com');
        console.log('[SecureBank Security Service] Email Dispatched:\nTo: manager@securebank.com\nSubject: Password Reset Request\nReset Link: http://localhost:3000/reset-password?user=manager&token=mocked_reset_token_manager');
      } else if (trimmed === 'teller' || trimmed === 'teller@securebank.com') {
        setForgotSuccess('A password reset link has been dispatched to: teller@securebank.com');
        console.log('[SecureBank Security Service] Email Dispatched:\nTo: teller@securebank.com\nSubject: Password Reset Request\nReset Link: http://localhost:3000/reset-password?user=teller&token=mocked_reset_token_teller');
      } else {
        setForgotError('No matching operator profile found.');
      }
      setForgotLoading(false);
    }, 1000);
  };

  if (user) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (data) => {
    setError('');
    setLoading(true);
    try {
      await login(data.username, data.password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container sx={{ minHeight: '100vh' }}>
      
      {/* Left Form Panel */}
      <Grid 
        item 
        xs={12} 
        md={5} 
        lg={4.5}
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          bgcolor: '#FFFFFF',
          px: { xs: 4, sm: 6, md: 8 },
          py: 4,
          minHeight: '100vh'
        }}
      >
        {/* Centered Content Wrapper */}
        <Box sx={{ my: 'auto', display: 'flex', flexDirection: 'column', width: '100%' }}>

          {/* Brand Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 6 }}>
            <AccountBalance sx={{ color: '#2563EB', fontSize: 32 }} />
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#0A2540', letterSpacing: '0.5px' }}>
              SecureBank
            </Typography>
          </Box>

        {/* Header Text */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0A2540', mb: 1 }}>
            Welcome Back!
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 500 }}>
            Please login to your account
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }}>{error}</Alert>}

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            
            <TextField
              fullWidth
              placeholder="Username"
              variant="outlined"
              {...register('username', { required: 'Username is required' })}
              error={Boolean(errors.username)}
              helperText={errors.username?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutline sx={{ color: '#94A3B8' }} />
                  </InputAdornment>
                ),
                sx: { borderRadius: '12px', height: '54px' }
              }}
            />

            <TextField
              fullWidth
              placeholder="Password"
              type="password"
              variant="outlined"
              {...register('password', { required: 'Password is required' })}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: '#94A3B8' }} />
                  </InputAdornment>
                ),
                sx: { borderRadius: '12px', height: '54px' }
              }}
            />

            {/* Remember Me / Forgot Password */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
              <FormControlLabel
                control={<Checkbox sx={{ '&.Mui-checked': { color: '#2563EB' } }} />}
                label={<Typography variant="body2" sx={{ fontWeight: 600, color: '#64748B' }}>Remember me</Typography>}
              />
              <Link 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  setOpenForgot(true); 
                  setForgotSuccess(''); 
                  setForgotError(''); 
                  setForgotEmail(''); 
                }} 
                underline="hover" 
                sx={{ fontSize: '13px', fontWeight: 700, color: '#2563EB' }}
              >
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                py: 1.75,
                borderRadius: '12px',
                backgroundColor: '#2563EB',
                fontWeight: 700,
                fontSize: '15px',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
                '&:hover': {
                  backgroundColor: '#1D4ED8',
                  boxShadow: '0 8px 16px rgba(29, 78, 216, 0.3)'
                },
                transition: 'all 0.2s ease',
                textTransform: 'none'
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
            </Button>

          </Box>
        </form>

      </Box>

        {/* Footer */}
        <Box sx={{ mt: 'auto', pt: 4, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>
            © 2026 SecureBank. All rights reserved.
          </Typography>
        </Box>

      </Grid>

      {/* Right Background Glass Panel */}
      <Grid 
        item 
        xs={false} 
        md={7} 
        lg={7.5}
        sx={{ 
          position: 'relative',
          backgroundImage: 'url(/building.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0, right: 0, bottom: 0, left: 0,
            background: 'linear-gradient(135deg, rgba(10, 37, 64, 0.4) 0%, rgba(15, 23, 42, 0.7) 100%)'
          }
        }}
      />

      {/* Forgot Password Dialog */}
      <Dialog 
        open={openForgot} 
        onClose={() => setOpenForgot(false)} 
        PaperProps={{ sx: { borderRadius: '16px', maxWidth: 440 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#0A2540' }}>Reset Password Access</DialogTitle>
        <form onSubmit={handleForgotSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            <Typography variant="body2" sx={{ color: '#64748B' }}>
              Enter your system username or registered email address. We will verify your credentials and dispatch a secure reset link.
            </Typography>

            {forgotError && <Alert severity="error" sx={{ borderRadius: '12px' }}>{forgotError}</Alert>}
            {forgotSuccess && <Alert severity="success" sx={{ borderRadius: '12px' }}>{forgotSuccess}</Alert>}

            <TextField
              fullWidth
              required
              label="Username or Email Address"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setOpenForgot(false)} sx={{ color: '#64748B', fontWeight: 700 }}>Close</Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={forgotLoading}
              sx={{ borderRadius: '12px', px: 3, bgcolor: '#2563EB', fontWeight: 700 }}
            >
              {forgotLoading ? <CircularProgress size={20} color="inherit" /> : 'Send Reset Link'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

    </Grid>
  );
};

export default Login;
