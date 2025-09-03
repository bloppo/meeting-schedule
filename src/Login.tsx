import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, FormControlLabel, Checkbox, InputAdornment, IconButton, Link as MuiLink } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [touched, setTouched] = useState({ username: false, password: false });

  const navigate = useNavigate();

  const usernameError = touched.username && username.trim().length < 3 ? 'Username must be at least 3 characters' : '';
  const passwordError = touched.password && password.length < 6 ? 'Password must be at least 6 characters' : '';
  const isValid = username.trim().length >= 3 && password.length >= 6;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    // TODO: replace with real auth
    if (remember) {
      try { localStorage.setItem('ms_last_user', username.trim()); } catch { /* ignore */ }
    }
    navigate('/');
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      background: 'var(--secondary-color)',
      pt: 8,
      pb: 4,
      px: 2
    }}>
      <Paper elevation={4} sx={{ p: 4, maxWidth: 420, width: '100%', borderRadius: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary">Sign in to manage your meetings</Typography>
        </Box>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Username"
            variant="outlined"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onBlur={() => setTouched(t => ({ ...t, username: true }))}
            error={Boolean(usernameError)}
            helperText={usernameError || ' '}
            required
            autoFocus
            fullWidth
          />
          <TextField
            label="Password"
            variant="outlined"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={() => setTouched(t => ({ ...t, password: true }))}
            error={Boolean(passwordError)}
            helperText={passwordError || ' '}
            required
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword(s => !s)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
          <FormControlLabel
            control={<Checkbox checked={remember} onChange={e => setRemember(e.target.checked)} />}
            label="Remember me"
          />
          <Button type="submit" variant="contained" color="primary" fullWidth disabled={!isValid}>
            Login
          </Button>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
            By continuing, you agree to our{' '}
            <MuiLink component={Link} to="/terms" underline="hover">
              Terms of Service
            </MuiLink>
            .
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
