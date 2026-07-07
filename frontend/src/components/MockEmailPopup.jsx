import React, { useEffect, useState } from 'react';
import { Mail, X } from 'lucide-react';

export default function MockEmailPopup({ email, name, otp, onClose }) {
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    if (!otp) return;

    // Tick down the time display every second
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    // Close the popup after 5 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [otp, onClose]);

  if (!otp) return null;

  return (
    <div className="email-simulator-overlay">
      <div className="email-simulator-card">
        <div className="email-simulator-header">
          <div className="email-simulator-title">
            <Mail size={18} className="gradient-text" />
            <span>Mobi 360 Mock Mail Client</span>
            <span className="email-simulator-badge">Simulation</span>
          </div>
          <button className="email-simulator-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="email-simulator-body">
          <div className="email-meta">
            <div><strong>From:</strong> security-auth@mobi360.com</div>
            <div><strong>To:</strong> {email || 'user@example.com'}</div>
            <div><strong>Subject:</strong> OTP Verification Code for Mobi 360 Account Setup</div>
          </div>
          <div className="email-content">
            <p>Hello <strong>{name || 'User'}</strong>,</p>
            <br />
            <p>Thank you for signing up with Mobi 360! To verify your email address and activate your account, please enter the following 6-digit One-Time Password (OTP) on the registration screen:</p>
            
            <div className="email-otp-box">
              {otp}
            </div>
            
            <p>This verification code is valid for 5 minutes. If you did not request this, you can safely ignore this email.</p>
            <br />
            <p>Best regards,<br /><strong>Mobi 360 Security Team</strong></p>
          </div>
          
          {/* Animated Auto-close Progress Bar */}
          <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.8rem', color: '#9ca3af' }}>
              <span>Closing in <strong>{timeLeft}s</strong>...</span>
              <span>Please remember or write down the OTP</span>
            </div>
            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', 
                  transformOrigin: 'left',
                  animation: 'shrinkWidth 5s linear forwards' 
                }} 
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

