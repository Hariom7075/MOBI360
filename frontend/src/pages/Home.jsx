import React from 'react';
import { Shield, Database, Smartphone, Users, Zap, CheckCircle2 } from 'lucide-react';

export default function Home({ onNavigate, dbUserCount }) {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <div className="hero-badge">
          <Zap size={14} />
          <span>Next-Gen Mobile Portal</span>
        </div>
        
        <h1 className="hero-title">
          Experience <span className="gradient-text">MOBI 360</span> Ecosystem
        </h1>
        
        <p className="hero-desc">
          A secure full-stack React application demo showing real-time database connection, password authentication, and custom Email OTP verification. Build your identity with cutting-edge security.
        </p>

        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => onNavigate('signup')}>
            Get Started (Signup)
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate('login')}>
            Access Portal (Login)
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
          <div className="glass" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Shield size={24} style={{ color: '#10b981' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Secure OTP</div>
              <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Verification demo</div>
            </div>
          </div>
          <div className="glass" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Database size={24} style={{ color: '#3b82f6' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Local DB</div>
              <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Real-time persistence</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-card glass">
          <div className="hero-card-header">
            <span className="hero-card-logo">MOBI 360</span>
            <CheckCircle2 size={20} style={{ color: '#10b981' }} />
          </div>
          
          <div className="hero-card-body">
            <div style={{ fontSize: '0.85rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              System Monitor
            </div>
            
            <div className="hero-card-status">
              <Zap size={14} />
              <span>Status: Active & Online</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Database Registry</span>
              <span className="hero-card-stat gradient-text">
                {dbUserCount} {dbUserCount === 1 ? 'User' : 'Users'}
              </span>
            </div>
          </div>
          
          <div className="hero-card-footer">
            <span>Server: localhost:5000</span>
            <span>Secure Node / React</span>
          </div>
        </div>
      </div>
    </div>
  );
}
