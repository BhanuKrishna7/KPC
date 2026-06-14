import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Shield, BookOpen, GraduationCap, UserCheck, Lock, Mail, User } from 'lucide-react';

export default function Auth() {
  const { login, signup } = useContext(AppContext);
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [className, setClassName] = useState('Class 12');
  const [batch, setBatch] = useState('Python Pro Batch');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (!isLogin && !name)) {
      setError('Please fill in all required fields');
      return;
    }

    if (isLogin) {
      const res = login(email, password);
      if (!res.success) {
        setError(res.message);
      }
    } else {
      const res = signup(name, email, password, role, className, batch);
      if (!res.success) {
        setError(res.message);
      }
    }
  };

  const handleQuickLogin = (demoEmail, demoPassword) => {
    setError('');
    login(demoEmail, demoPassword);
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: 'var(--bg-main)',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #f1f5f9 100%)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--primary)',
            color: 'white',
            borderRadius: 'var(--radius)',
            padding: '0.75rem',
            marginBottom: '1rem',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <BookOpen size={32} />
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', letterSpacing: '-0.05em', color: 'var(--secondary)' }}>
            Krishna <span style={{ color: 'var(--primary)' }}>Coaching Institute</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
            Premium Coaching & Programming Institute
          </p>
        </div>

        {/* Main Card */}
        <div className="card" style={{ padding: '2rem', boxShadow: 'var(--shadow-lg)' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            {isLogin ? 'Welcome Back' : 'Create Your Account'}
          </h2>

          {error && (
            <div style={{
              backgroundColor: 'var(--danger-light)',
              border: '1px solid var(--danger-border)',
              color: 'var(--danger)',
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem',
              marginBottom: '1.25rem',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-light)' }} />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-light)' }} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-light)' }} />
                <input
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <>
                <div className="form-group">
                  <label className="form-label">Select Your Role</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className={`btn ${role === 'student' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setRole('student')}
                      style={{ fontSize: '0.8rem', padding: '0.5rem 0.25rem' }}
                    >
                      Student
                    </button>
                    <button
                      type="button"
                      className={`btn ${role === 'teacher' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setRole('teacher')}
                      style={{ fontSize: '0.8rem', padding: '0.5rem 0.25rem' }}
                    >
                      Teacher
                    </button>
                    <button
                      type="button"
                      className={`btn ${role === 'admin' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setRole('admin')}
                      style={{ fontSize: '0.8rem', padding: '0.5rem 0.25rem' }}
                    >
                      Admin
                    </button>
                  </div>
                </div>

                {role === 'student' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Class</label>
                      <select
                        className="form-input"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                      >
                        <option value="Class 10">Class 10</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12</option>
                        <option value="Graduates">Graduates</option>
                      </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Batch</label>
                      <select
                        className="form-input"
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                      >
                        <option value="Python Pro Batch">Python Pro Batch</option>
                        <option value="Core Python Batch">Core Python Batch</option>
                        <option value="Data Structures Batch">DS & Algo Batch</option>
                      </select>
                    </div>
                  </div>
                )}
              </>
            )}

            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
            </span>{' '}
            <button
              onClick={() => {
                setError('');
                setIsLogin(!isLogin);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </div>
        </div>

        {/* Quick Demo Login Panel */}
        <div className="card" style={{ borderStyle: 'dashed', borderColor: 'var(--primary-border)', backgroundColor: 'var(--primary-light)' }}>
          <h3 style={{ fontSize: '0.95rem', color: 'var(--primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
            <UserCheck size={16} /> Quick Demo Login (One-Click)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              onClick={() => handleQuickLogin('student@krishnacoachinginstitute.com', 'student123')}
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: 'flex-start', display: 'flex', width: '100%' }}
            >
              <GraduationCap size={16} style={{ color: 'var(--primary)' }} />
              <div style={{ textAlign: 'left', flexGrow: 1 }}>
                <strong>Aarav Sharma</strong> <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(Student, Class 12)</span>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('teacher@krishnacoachinginstitute.com', 'teacher123')}
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: 'flex-start', display: 'flex', width: '100%' }}
            >
              <BookOpen size={16} style={{ color: 'var(--live)' }} />
              <div style={{ textAlign: 'left', flexGrow: 1 }}>
                <strong>Prof. Krishna Kumar</strong> <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(Teacher, Core & Advanced)</span>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('admin@krishnacoachinginstitute.com', 'admin123')}
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: 'flex-start', display: 'flex', width: '100%' }}
            >
              <Shield size={16} style={{ color: 'var(--danger)' }} />
              <div style={{ textAlign: 'left', flexGrow: 1 }}>
                <strong>Admin Principal</strong> <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(System Admin Dashboard)</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
