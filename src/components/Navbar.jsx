import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Bell, LogOut, RefreshCw, BookOpen, User, CheckCircle } from 'lucide-react';

export default function Navbar() {
  const { currentUser, switchRole, logout, notifications, clearNotifications } = useContext(AppContext);
  const [showNotifications, setShowNotifications] = useState(false);

  if (!currentUser) return null;

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <span className="badge badge-danger">ADMINISTRATOR</span>;
      case 'teacher':
        return <span className="badge badge-live">TEACHER FACULTY</span>;
      default:
        return <span className="badge badge-primary">STUDENT</span>;
    }
  };

  return (
    <header style={{
      backgroundColor: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0.75rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}>
        {/* Logo and Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--primary)',
            color: 'white',
            borderRadius: '0.5rem',
            padding: '0.5rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <BookOpen size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: 1, letterSpacing: '-0.03em' }}>
              Krishna <span style={{ color: 'var(--primary)' }}>Coaching Institute</span>
            </h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Premium Coaching & Programming Portal</span>
          </div>
        </div>

        {/* Right Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Developer / Tester Role Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', backgroundColor: 'var(--border-light)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', display: 'none', md: 'inline' }}>Switch Role:</span>
            <select
              value={currentUser.role}
              onChange={(e) => switchRole(e.target.value)}
              style={{
                fontSize: '0.75rem',
                fontWeight: '600',
                border: 'none',
                background: 'transparent',
                color: 'var(--primary)',
                cursor: 'pointer',
                outline: 'none',
                padding: '0.125rem'
              }}
            >
              <option value="student">Student View</option>
              <option value="teacher">Teacher View</option>
              <option value="admin">Admin View</option>
            </select>
          </div>

          {/* User Badge */}
          <div style={{ display: 'none', sm: 'flex', alignItems: 'center' }}>
            {getRoleBadge(currentUser.role)}
          </div>

          {/* Notifications Bell */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition)'
              }}
              className="btn-secondary"
            >
              <Bell size={20} />
              {notifications.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  backgroundColor: 'var(--danger)',
                  color: 'white',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div style={{
                position: 'absolute',
                right: 0,
                marginTop: '0.5rem',
                width: '320px',
                backgroundColor: 'white',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 100,
                overflow: 'hidden'
              }}>
                <div style={{
                  padding: '0.75rem 1rem',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: 'var(--bg-main)'
                }}>
                  <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>Push Notifications</span>
                  {notifications.length > 0 && (
                    <button
                      onClick={() => {
                        clearNotifications();
                        setShowNotifications(false);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--danger)',
                        fontSize: '0.75rem',
                        fontWeight: '550',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.875rem' }}>
                      <CheckCircle size={28} style={{ color: 'var(--success)', marginBottom: '0.5rem', opacity: 0.6 }} />
                      <p>All caught up!</p>
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div key={notif.id} style={{
                        padding: '0.75rem 1rem',
                        borderBottom: '1px solid var(--border-light)',
                        fontSize: '0.8125rem',
                        transition: 'var(--transition)'
                      }} className="side-nav-item">
                        <p style={{ color: 'var(--text-main)', marginBottom: '0.125rem' }}>{notif.text}</p>
                        <span style={{ color: 'var(--text-light)', fontSize: '0.7rem' }}>{notif.timestamp}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Info & Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '1px solid var(--border)', paddingLeft: '0.75rem' }}>
            <div style={{ display: 'none', md: 'block', textAlign: 'right' }}>
              <p style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--secondary)', lineHeight: 1.2 }}>
                {currentUser.name}
              </p>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {currentUser.class || 'Faculty'}
              </span>
            </div>

            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-light)',
              border: '1px solid var(--primary-border)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '0.875rem'
            }}>
              {getInitials(currentUser.name)}
            </div>

            <button
              onClick={logout}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--danger)',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition)'
              }}
              className="btn-secondary"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
