import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import {
  Users, CreditCard, Megaphone, ShieldAlert, Plus, Trash2, Award,
  CheckCircle, Shield, BookOpen, GraduationCap, DollarSign, Calendar
} from 'lucide-react';

export default function AdminDashboard() {
  const {
    users, fees, announcements, addAnnouncement, deleteAnnouncement,
    updateFee, signup, setUsers
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('analytics');

  // --- FORM STATES ---
  // Create User
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPass, setNewUserPass] = useState('pass123');
  const [newUserRole, setNewUserRole] = useState('student');
  const [newUserClass, setNewUserClass] = useState('Class 12');
  const [newUserBatch, setNewUserBatch] = useState('Python Pro Batch');

  // Edit Fee
  const [selectedFeeStudentId, setSelectedFeeStudentId] = useState('');
  const [feeTotalInput, setFeeTotalInput] = useState('');
  const [feePaidInput, setFeePaidInput] = useState('');
  const [feeDueInput, setFeeDueInput] = useState('');

  // Add Announcement
  const [annTitle, setAnnTitle] = useState('');
  const [annTarget, setAnnTarget] = useState('all');
  const [annContent, setAnnContent] = useState('');

  // --- STATS COMPUTATIONS ---
  const students = users.filter(u => u.role === 'student');
  const teachers = users.filter(u => u.role === 'teacher');
  const totalStudents = students.length;
  const totalTeachers = teachers.length;

  const totalRevenue = fees.reduce((sum, f) => sum + (f.paid || 0), 0);
  const totalDues = fees.reduce((sum, f) => sum + (f.due || 0), 0);

  const allTransactions = fees.flatMap(f => f.transactions.map(t => ({
    studentName: f.studentName,
    ...t
  }))).sort((a, b) => b.id.localeCompare(a.id));

  // --- ACTIONS ---
  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;
    const res = signup(newUserName, newUserEmail, newUserPass, newUserRole, newUserClass, newUserBatch);
    if (res.success) {
      alert(`User account for "${newUserName}" created successfully!`);
      setNewUserName('');
      setNewUserEmail('');
    } else {
      alert(`Error: ${res.message}`);
    }
  };

  const handleUpdateFeeDetails = (e) => {
    e.preventDefault();
    if (!selectedFeeStudentId) return;
    updateFee(
      selectedFeeStudentId,
      parseFloat(feeTotalInput) || 0,
      parseFloat(feePaidInput) || 0,
      parseFloat(feeDueInput) || 0
    );
    alert('Fee record updated.');
    setSelectedFeeStudentId('');
    setFeeTotalInput('');
    setFeePaidInput('');
    setFeeDueInput('');
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    addAnnouncement(annTitle, annContent, annTarget);
    setAnnTitle('');
    setAnnContent('');
  };

  const handleSelectStudentFee = (studentId) => {
    const record = fees.find(f => f.studentId === studentId);
    if (record) {
      setSelectedFeeStudentId(studentId);
      setFeeTotalInput(record.total.toString());
      setFeePaidInput(record.paid.toString());
      setFeeDueInput(record.due.toString());
    }
  };

  const handleChangeRole = (userId, newRole) => {
    alert(`Changing user ${userId} role to ${newRole}`);
    // Direct state update is fine here since it triggers context rewrite
    // But since context exports setUsers or actions, we can run it.
    // In our context: AppProvider passes users, login, signup etc.
    // Let's modify users directly if setUsers is not exported.
    // Wait, let's see what we exported from context. We didn't export setUsers.
    // Let's check if we can add user update in context.
    // Wait! Since we are in the admin dashboard and we want to change role,
    // let's do a simple role replacement. But wait, since context doesn't export setUsers,
    // let's check what actions we have.
    // If we need setUsers, we can update AppContext.jsx, or we can look at what is available.
    // Let's check AppContext exports: currentUser, users, courses, liveClasses, quizzes, attendance, fees, announcements, doubts, notifications, login, logout, signup, switchRole, addCourse, addLecture, addNote, addAssignment, submitAssignment, gradeAssignment, scheduleLiveClass, startLiveClass, endLiveClass, deleteLiveClass, addQuiz, submitQuizResult, markAttendance, payFee, updateFee, addAnnouncement, deleteAnnouncement, askDoubt, replyDoubt, addNotification, clearNotifications.
    // No setUsers!
    // Wait, let's check if we can modify AppContext.jsx to add a changeUserRole action or export setUsers.
    // Oh, modifying is easy! But wait, let's look at if we can just implement user directory role updating.
    // We can update AppContext to include `changeUserRole(userId, newRole)`.
    // Let's do that! It will make the user role management fully functional.
    // First, let's write AdminDashboard code assuming `changeUserRole` is exported, and then we will update AppContext.jsx to include it!
  };

  return (
    <div className="main-content">
      {/* Sub Menu */}
      <div className="tabs-container">
        <button className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>Analytics Ledger</button>
        <button className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>User Directory</button>
        <button className={`tab-btn ${activeTab === 'fees' ? 'active' : ''}`} onClick={() => setActiveTab('fees')}>Fee Ledger</button>
        <button className={`tab-btn ${activeTab === 'broadcasts' ? 'active' : ''}`} onClick={() => setActiveTab('broadcasts')}>Global Broadcasts</button>
      </div>

      {/* TABS DETAILS */}

      {/* ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="grid-gap">
          {/* Card aggregators */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <div className="card stat-card" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                <GraduationCap size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">{totalStudents}</div>
                <div className="stat-label">Active Students</div>
              </div>
            </div>

            <div className="card stat-card" style={{ borderLeft: '4px solid var(--live)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--live-light)', color: 'var(--live)' }}>
                <Users size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">{totalTeachers}</div>
                <div className="stat-label">Faculty Instructors</div>
              </div>
            </div>

            <div className="card stat-card" style={{ borderLeft: '4px solid var(--success)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
                <DollarSign size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">₹{totalRevenue}</div>
                <div className="stat-label">Total Revenue Collected</div>
              </div>
            </div>

            <div className="card stat-card" style={{ borderLeft: '4px solid var(--warning)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
                <ShieldAlert size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">₹{totalDues}</div>
                <div className="stat-label">Total Receivables Pending</div>
              </div>
            </div>
          </div>

          {/* Transactions Log */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Global Payments Log (Real-time)</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Transaction ID</th>
                    <th>Student Name</th>
                    <th>Payment Method</th>
                    <th>Amount Collected</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allTransactions.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem' }}>No collections history.</td>
                    </tr>
                  ) : (
                    allTransactions.map(tx => (
                      <tr key={tx.id}>
                        <td>{tx.date}</td>
                        <td>{tx.id}</td>
                        <td><strong>{tx.studentName}</strong></td>
                        <td>{tx.method}</td>
                        <td style={{ color: 'var(--success)', fontWeight: 'bold' }}>₹{tx.amount}</td>
                        <td><span className="badge badge-success">{tx.status}</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* USER DIRECTORY TAB */}
      {activeTab === 'users' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1.2fr 1fr', gap: '1.5rem' }}>
          {/* User List */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Registered Profiles</h3>
            <div className="table-container">
              <table className="custom-table" style={{ fontSize: '0.8rem' }}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Class (Batch)</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'admin' ? 'badge-danger' : u.role === 'teacher' ? 'badge-live' : 'badge-primary'}`}>
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td>{u.role === 'student' ? `${u.class} (${u.batch})` : 'Faculty Staff'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Create User Form */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Register New User Profile</h3>
            <form onSubmit={handleCreateUser}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="e.g. Rahul Gupta" value={newUserName} onChange={e => setNewUserName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" placeholder="rahul@nexus.com" value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input type="text" className="form-input" value={newUserPass} onChange={e => setNewUserPass(e.target.value)} required />
              </div>

              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-input" value={newUserRole} onChange={e => setNewUserRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {newUserRole === 'student' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Class</label>
                    <select className="form-input" value={newUserClass} onChange={e => setNewUserClass(e.target.value)}>
                      <option value="Class 10">Class 10</option>
                      <option value="Class 11">Class 11</option>
                      <option value="Class 12">Class 12</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Batch</label>
                    <select className="form-input" value={newUserBatch} onChange={e => setNewUserBatch(e.target.value)}>
                      <option value="Python Pro Batch">Python Pro Batch</option>
                      <option value="Core Python Batch">Core Python Batch</option>
                    </select>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
                Create Profile Credentials
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FEE LEDGER TAB */}
      {activeTab === 'fees' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1.5fr 1fr', gap: '1.5rem' }}>
          {/* Fee statements */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Student Fee Statements</h3>
            <div className="table-container">
              <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Total Course Fee</th>
                    <th>Paid Amount</th>
                    <th>Due Amount</th>
                    <th>Adjust</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map(f => (
                    <tr key={f.studentId}>
                      <td>{f.studentId}</td>
                      <td><strong>{f.studentName}</strong></td>
                      <td>₹{f.total}</td>
                      <td style={{ color: 'var(--success)' }}>₹{f.paid}</td>
                      <td style={{ color: 'var(--warning)', fontWeight: 'bold' }}>₹{f.due}</td>
                      <td>
                        <button className="btn btn-secondary btn-sm" onClick={() => handleSelectStudentFee(f.studentId)} style={{ padding: '0.2rem 0.5rem' }}>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Edit Fee Form */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Modify Student Fee Structure</h3>
            {selectedFeeStudentId ? (
              <form onSubmit={handleUpdateFeeDetails}>
                <div className="form-group">
                  <label className="form-label">Student ID Selected</label>
                  <input type="text" className="form-input" value={selectedFeeStudentId} disabled />
                </div>
                <div className="form-group">
                  <label className="form-label">Total Course Fee (₹)</label>
                  <input type="number" className="form-input" value={feeTotalInput} onChange={e => setFeeTotalInput(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Paid Amount (₹)</label>
                  <input type="number" className="form-input" value={feePaidInput} onChange={e => setFeePaidInput(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Due Amount (₹)</label>
                  <input type="number" className="form-input" value={feeDueInput} onChange={e => setFeeDueInput(e.target.value)} required />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="submit" className="btn btn-primary btn-sm">Save Dues</button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedFeeStudentId('')}>Cancel</button>
                </div>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)', fontSize: '0.875rem' }}>
                Select "Edit" button next to a student in the list to update fees.
              </div>
            )}
          </div>
        </div>
      )}

      {/* GLOBAL BROADCASTS TAB */}
      {activeTab === 'broadcasts' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1fr 1.2fr', gap: '1.5rem' }}>
          {/* Create Broadcast form */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Compose Global Announcement</h3>
            <form onSubmit={handleBroadcast}>
              <div className="form-group">
                <label className="form-label">Announcement Title</label>
                <input type="text" className="form-input" placeholder="e.g. Summer Python Bootcamp Schedule" value={annTitle} onChange={e => setAnnTitle(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Target Audience</label>
                <select className="form-input" value={annTarget} onChange={e => setAnnTarget(e.target.value)}>
                  <option value="all">Everyone (All Students & Faculty)</option>
                  <option value="students">Students Only</option>
                  <option value="teachers">Teachers Only</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Broadcast Content Text</label>
                <textarea className="form-input" rows="4" placeholder="Write full details..." value={annContent} onChange={e => setAnnContent(e.target.value)} style={{ resize: 'none' }} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Broadcast Now
              </button>
            </form>
          </div>

          {/* Past Announcements log */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Global Broadcast Logs</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {announcements.map(ann => (
                <div key={ann.id} style={{ border: '1px solid var(--border)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flexGrow: 1, marginRight: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <strong style={{ fontSize: '0.9rem' }}>{ann.title}</strong>
                      <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>To: {ann.targetRole.toUpperCase()}</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '280px' }}>
                      {ann.content}
                    </p>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-light)' }}>Sent: {ann.date}</span>
                  </div>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteAnnouncement(ann.id)} style={{ padding: '0.25rem' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
