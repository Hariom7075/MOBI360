import React, { useState } from 'react';
import { Mail, Lock, LogIn, Eye, EyeOff, CheckCircle } from 'lucide-react';

export default function Login({ onLoginSuccess, user, onLogout, showNotification, backendUrl, setActivePage }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      showNotification('Please enter email and password.', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${backendUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        showNotification(data.message, 'success');
        onLoginSuccess(data.user);
      } else {
        showNotification(data.message || 'Login failed.', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      showNotification('Server connection error.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="success-dashboard glass">
        <div className="success-icon-wrapper">
          <CheckCircle size={40} />
        </div>
        <h2 className="success-title gradient-text">Login Successful</h2>
        <div style={{ textAlign: 'center', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p>Welcome back, <strong>{user.name}</strong>!</p>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Email: {user.email}</p>
        </div>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
          <button className="btn btn-primary" onClick={() => setActivePage('database')}>
            View Database Records
          </button>
          <button className="btn btn-danger" onClick={onLogout}>
            Logout Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card glass">
      <div className="auth-header">
        <h2 className="auth-title">Access Portal</h2>
        <p className="auth-subtitle">Verify credentials to connect to MOBI 360</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-container">
            <Mail size={16} className="input-icon" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input-field"
              placeholder="hari@gmail.com"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-container">
            <Lock size={16} className="input-icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>

        <p className="auth-switch-text">
          Don't have an account?{' '}
          <span className="auth-link" onClick={() => setActivePage('signup')}>
            Sign up here
          </span>
        </p>
      </form>
    </div>
  );
}
