import React from 'react';
import { Smartphone, Home, LogIn, UserPlus, Database, LogOut } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand-container" onClick={() => setActivePage('home')} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
          <path fill="#eab308" fillRule="evenodd" d="M 50,50 m -40,0 a 40,40 0 1,0 80,0 a 40,40 0 1,0 -80,0 M 50,50 m -18,0 a 18,18 0 1,1 36,0 a 18,18 0 1,1 -36,0" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.5px', color: '#f3f4f6', fontFamily: 'system-ui' }}>
            WEBMOB<span style={{ color: '#ef4444' }}>i</span> 360
          </span>
          <span style={{ fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.5px', color: '#9ca3af', marginTop: '1px', textTransform: 'uppercase', fontFamily: 'system-ui' }}>
            Thinker's & Doer's
          </span>
        </div>
      </div>
      
      <ul className="nav-links">
        <li>
          <a
            className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
            onClick={() => setActivePage('home')}
          >
            <Home size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Home
          </a>
        </li>
        <li>
          <a
            className={`nav-link ${activePage === 'login' ? 'active' : ''}`}
            onClick={() => setActivePage('login')}
          >
            <LogIn size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Login
          </a>
        </li>
        <li>
          <a
            className={`nav-link ${activePage === 'signup' ? 'active' : ''}`}
            onClick={() => setActivePage('signup')}
          >
            <UserPlus size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Signup
          </a>
        </li>
        <li>
          <a
            className={`nav-link ${activePage === 'database' ? 'active' : ''}`}
            onClick={() => setActivePage('database')}
          >
            <Database size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Database
          </a>
        </li>
        {user && (
          <li>
            <a className="nav-link" onClick={onLogout} style={{ color: '#ef4444' }}>
              <LogOut size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Logout ({user.name})
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
}
