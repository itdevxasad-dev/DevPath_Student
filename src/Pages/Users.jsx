import React, { useState, useEffect } from 'react';
import { Trash2, RefreshCw, Users } from 'lucide-react';

const API_BASE_URL = 'http://localhost:3001/api';

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/users`);
      const data = await response.json();
      setUsers(data.data || []);
    } catch (error) {
      console.error('Failed to load users:', error);
      setMessage({ type: 'error', text: 'Failed to load users' });
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Bu foydalanuvchini o\'chirishni istaysizmi?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Foydalanuvchi o\'chirildi' });
        loadUsers();
      } else {
        setMessage({ type: 'error', text: 'Failed to delete user' });
      }
    } catch (error) {
      console.error('Failed to delete user:', error);
      setMessage({ type: 'error', text: 'Failed to delete user' });
    }
  };

  const containerStyle = {
    minHeight: '100vh',
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'inherit'
  };

  const contentStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    color: 'white'
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const buttonStyle = {
    padding: '0.75rem 1.5rem',
    background: 'white',
    color: '#667eea',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease'
  };

  const messageStyle = {
    padding: '1rem',
    marginBottom: '1.5rem',
    borderRadius: '8px',
    backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
    color: message.type === 'success' ? '#155724' : '#721c24',
    border: `1px solid ${message.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    overflow: 'hidden'
  };

  const theadStyle = {
    backgroundColor: '#f8f9fa',
    borderBottom: '2px solid #e0e0e0'
  };

  const thStyle = {
    padding: '1rem',
    textAlign: 'left',
    fontWeight: '600',
    color: '#333',
    fontSize: '0.9rem',
    textTransform: 'uppercase'
  };

  const tdStyle = {
    padding: '1rem',
    borderBottom: '1px solid #e0e0e0',
    color: '#555'
  };

  const trHoverStyle = {
    backgroundColor: '#f5f5f5',
    transition: 'background-color 0.2s'
  };

  const deleteButtonStyle = {
    padding: '0.5rem 1rem',
    background: '#ff6b6b',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease'
  };

  const phoneStyle = {
    fontWeight: '600',
    color: '#667eea'
  };

  const emptyStyle = {
    textAlign: 'center',
    padding: '3rem',
    color: 'white',
    fontSize: '1.1rem'
  };

  const loadingStyle = {
    textAlign: 'center',
    padding: '2rem',
    color: 'white',
    fontSize: '1.1rem'
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>
            <Users size={32} /> Barcha Foydalanuvchilar
          </h1>
          <button
            style={buttonStyle}
            onClick={loadUsers}
            disabled={loading}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.transform = 'scale(1.05)';
              }
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
          >
            <RefreshCw size={18} /> Yangilash
          </button>
        </div>

        {message.text && <div style={messageStyle}>{message.text}</div>}

        {loading ? (
          <div style={loadingStyle}>Yuklanmoqda...</div>
        ) : users.length === 0 ? (
          <div style={emptyStyle}>Foydalanuvchilar topilmadi</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={tableStyle}>
              <thead style={theadStyle}>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Ism Familiya</th>
                  <th style={thStyle}>Telefon</th>
                  <th style={thStyle}>Email</th>
                  <th style={thStyle}>Shahar</th>
                  <th style={thStyle}>Jinsi</th>
                  <th style={thStyle}>Ro'yxatdan O'tgan</th>
                  <th style={thStyle}>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    style={trHoverStyle}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#f0f0f0';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#f5f5f5';
                    }}
                  >
                    <td style={tdStyle}>{user.id}</td>
                    <td style={tdStyle}>{user.fullName || `${user.firstName} ${user.lastName}`}</td>
                    <td style={{ ...tdStyle, ...phoneStyle }}>
                      {user.phone}
                    </td>
                    <td style={tdStyle}>{user.email}</td>
                    <td style={tdStyle}>{user.city || '-'}</td>
                    <td style={tdStyle}>{user.gender || '-'}</td>
                    <td style={tdStyle}>
                      {new Date(user.registeredAt).toLocaleDateString('uz-UZ')}
                    </td>
                    <td style={tdStyle}>
                      <button
                        style={deleteButtonStyle}
                        onClick={() => deleteUser(user.id)}
                        onMouseOver={(e) => {
                          e.target.style.backgroundColor = '#ee5a52';
                          e.target.style.transform = 'scale(1.05)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.backgroundColor = '#ff6b6b';
                          e.target.style.transform = 'scale(1)';
                        }}
                      >
                        <Trash2 size={14} /> O'chirish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
