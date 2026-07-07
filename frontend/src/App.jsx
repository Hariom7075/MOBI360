import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DatabaseView from './pages/DatabaseView';

const BACKEND_URL = 'http://localhost:5000';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [refreshCounter, setRefreshCounter] = useState(0);
  const [dbUserCount, setDbUserCount] = useState(0);

  // Show a toast message
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
  };

  const handleCloseNotification = () => {
    setNotification({ message: '', type: '' });
  };

  // Fetch count of users in database to show on landing page
  const fetchUserCount = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/database/users`);
      if (response.ok) {
        const data = await response.json();
        setDbUserCount(data.length);
      }
    } catch (error) {
      console.error('Failed to fetch user count from server:', error);
    }
  };

  useEffect(() => {
    fetchUserCount();
  }, [refreshCounter, activePage]);

  // Update document title dynamically based on active page
  useEffect(() => {
    const pageNames = {
      home: 'Home',
      login: 'Login',
      signup: 'Signup',
      database: 'Database'
    };
    const pageTitle = pageNames[activePage] || 'Home';
    document.title = `${pageTitle} - WebMobi 360`;
  }, [activePage]);

  // Triggers refresh of Database page and system status
  const triggerRefresh = () => {
    setRefreshCounter(prev => prev + 1);
  };

  const handleSignupSuccess = () => {
    triggerRefresh();
    // Redirect to login page after successful registration
    setActivePage('login');
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    showNotification('Logged out successfully.', 'info');
    setActivePage('home');
  };

  // Render correct page view
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onNavigate={setActivePage} dbUserCount={dbUserCount} />;
      case 'login':
        return (
          <Login
            user={user}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            showNotification={showNotification}
            backendUrl={BACKEND_URL}
            setActivePage={setActivePage}
          />
        );
      case 'signup':
        return (
          <Signup
            onSignupSuccess={handleSignupSuccess}
            showNotification={showNotification}
            backendUrl={BACKEND_URL}
          />
        );
      case 'database':
        return (
          <DatabaseView
            backendUrl={BACKEND_URL}
            showNotification={showNotification}
            refreshCounter={refreshCounter}
            triggerRefresh={triggerRefresh}
          />
        );
      default:
        return <Home onNavigate={setActivePage} dbUserCount={dbUserCount} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        onLogout={handleLogout}
      />
      
      <main className="main-content">
        {renderPage()}
      </main>

      <Notification
        message={notification.message}
        type={notification.type}
        onClose={handleCloseNotification}
      />
    </div>
  );
}
