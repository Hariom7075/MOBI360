import React, { useState, useEffect } from 'react';
import { Database, Trash2, RefreshCw, CheckCircle, Wifi, WifiOff } from 'lucide-react';

export default function DatabaseView({ backendUrl, showNotification, refreshCounter, triggerRefresh }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/api/database/users`);
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
        setConnected(true);
      } else {
        setConnected(false);
        showNotification('Failed to read database records.', 'error');
      }
    } catch (error) {
      console.error('Error fetching database:', error);
      setConnected(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshCounter]);

  const handleClearDatabase = async () => {
    if (!window.confirm('Are you sure you want to clear the simulated database file? All registered users will be deleted.')) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/api/database/clear`, {
        method: 'POST'
      });
      const data = await response.json();
      if (data.success) {
        showNotification(data.message, 'success');
        triggerRefresh();
      } else {
        showNotification(data.message || 'Failed to clear database.', 'error');
      }
    } catch (error) {
      console.error('Error clearing database:', error);
      showNotification('Server connection error.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="db-container glass">
      <div className="db-header">
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Database Explorer</h2>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Live records stored in MongoDB database <code style={{ color: '#60a5fa' }}>mobi360</code> (collection: <code style={{ color: '#a855f7' }}>users</code>)
          </p>

        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div className={`db-conn-status ${!connected ? 'disconnected' : ''}`}>
            {connected ? (
              <>
                <Wifi size={14} />
                <span>Connected</span>
              </>
            ) : (
              <>
                <WifiOff size={14} />
                <span>Offline</span>
              </>
            )}
          </div>
          <button
            className="btn btn-outline"
            style={{ width: 'auto', padding: '0.5rem' }}
            onClick={fetchUsers}
            disabled={loading}
            title="Refresh database"
          >
            <RefreshCw size={16} className={loading ? 'spin-anim' : ''} />
          </button>
        </div>
      </div>

      {users.length > 0 ? (
        <>
          <div className="table-wrapper">
            <table className="db-table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Password (Masked)</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={index}>
                    <td style={{ color: '#9ca3af', fontWeight: 600 }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{user.name}</td>
                    <td>{user.email}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '1rem', letterSpacing: '2px', color: '#60a5fa' }}>
                      {user.passwordMasked}
                    </td>
                    <td style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
                      {new Date(user.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button
              onClick={handleClearDatabase}
              className="btn btn-danger"
              style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              disabled={loading}
            >
              <Trash2 size={16} />
              Clear Database Records
            </button>
          </div>
        </>
      ) : (
        <div className="db-empty-state glass">
          <Database size={48} className="db-empty-icon" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Database is Empty</h3>
          <p style={{ maxWidth: '400px', fontSize: '0.9rem', color: '#9ca3af' }}>
            There are no users registered in the system yet. Go to the <strong>Signup</strong> tab to create an account, verify the OTP, and see it populate in this database.
          </p>
        </div>
      )}
    </div>
  );
}
