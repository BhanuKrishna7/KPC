import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function AppContent() {
  const { currentUser } = useContext(AppContext);

  // Router based on user role
  const renderDashboard = () => {
    switch (currentUser.role) {
      case 'admin':
        return <AdminDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'student':
      default:
        return <StudentDashboard />;
    }
  };

  if (!currentUser) {
    return <Auth />;
  }

  return (
    <div className="app-container">
      <Navbar />
      <main style={{ flexGrow: 1 }}>
        {renderDashboard()}
      </main>
      <footer style={{
        backgroundColor: 'var(--secondary)',
        color: '#94a3b8',
        padding: '2rem 1rem',
        borderTop: '1px solid var(--border)',
        textAlign: 'center',
        fontSize: '0.85rem'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', md: 'row', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <strong style={{ color: 'white', fontSize: '1rem' }}>Krishna Coaching Institute</strong>
            <p style={{ marginTop: '0.25rem' }}>Empowering students through premium coding and OOPS foundations.</p>
          </div>
          <div>
            &copy; {new Date().getFullYear()} Krishna Coaching Institute. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
