import React, { useState, useRef } from 'react';
import { User, Mail, Lock, CheckCircle, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import MockEmailPopup from '../components/MockEmailPopup';

export default function Signup({ onSignupSuccess, showNotification, backendUrl }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [step, setStep] = useState('form'); // 'form' or 'otp'
  const [loading, setLoading] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState('');
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showMailModal, setShowMailModal] = useState(false);

  const otpRefs = useRef([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      showNotification('All fields are required.', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showNotification('Passwords do not match.', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${backendUrl}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password, confirmPassword })
      });

      const data = await response.json();

      if (data.success) {
        showNotification(data.message, 'success');
        setSimulatedOtp(data.otp);
        setStep('otp');
        setShowMailModal(true);
      } else {
        showNotification(data.message || 'Signup failed.', 'error');
      }
    } catch (error) {
      console.error('Signup error:', error);
      showNotification('Server connection error.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // OTP entering functions
  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value.slice(-1); // Only take last character
    setOtpValues(newOtpValues);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    // Backspace to focus previous input
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpRefs.current[index - 1].focus();
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const otp = otpValues.join('');
    if (otp.length < 6) {
      showNotification('Please enter the complete 6-digit OTP.', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${backendUrl}/api/auth/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: formData.email, otp })
      });

      const data = await response.json();

      if (data.success) {
        showNotification(data.message, 'success');
        setShowMailModal(false);
        onSignupSuccess();
      } else {
        showNotification(data.message || 'OTP verification failed.', 'error');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      showNotification('Server connection error.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-card glass">
        {step === 'form' ? (
          <>
            <div className="auth-header">
              <h2 className="auth-title">Create Account</h2>
              <p className="auth-subtitle">Join MOBI 360 to manage your system</p>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-container">
                  <User size={16} className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Hari Om"
                    required
                  />
                </div>
              </div>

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

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <div className="input-container">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Sending OTP...' : 'Sign Up'}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="auth-header">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
                <ShieldCheck size={48} style={{ color: '#3b82f6' }} />
              </div>
              <h2 className="auth-title">Verify OTP</h2>
              <p className="auth-subtitle">We have sent a verification code to {formData.email}</p>
            </div>

            <form onSubmit={handleOtpSubmit}>
              <div className="otp-container">
                {otpValues.map((value, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={value}
                    ref={(el) => (otpRefs.current[index] = el)}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="otp-input"
                    required
                  />
                ))}
              </div>

              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowMailModal(true)}
                  className="auth-link"
                  style={{ background: 'none', border: 'none', fontStyle: 'italic', fontSize: '0.85rem' }}
                >
                  Click to open simulated Mock Email inbox
                </button>
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Verifying...' : 'Verify & Register'}
              </button>

              <button
                type="button"
                className="btn btn-outline"
                style={{ marginTop: '0.75rem' }}
                onClick={() => setStep('form')}
              >
                Back to Sign Up
              </button>
            </form>
          </>
        )}
      </div>

      {showMailModal && (
        <MockEmailPopup
          email={formData.email}
          name={formData.name}
          otp={simulatedOtp}
          onClose={() => setShowMailModal(false)}
        />
      )}
    </>
  );
}
