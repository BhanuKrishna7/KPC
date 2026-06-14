import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import {
  BookOpen, Video, Award, HelpCircle, Calendar, CreditCard, Play, Download,
  CheckCircle, ArrowRight, Clock, MessageSquare, Send, AlertTriangle, User,
  ListOrdered, Plus
} from 'lucide-react';

export default function StudentDashboard() {
  const {
    currentUser, courses, liveClasses, quizzes, attendance, fees,
    announcements, doubts, submitAssignment, submitQuizResult, payFee,
    askDoubt, replyDoubt, users
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeLecture, setActiveLecture] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);

  // Quiz execution states
  const [currentQuizQuestions, setCurrentQuizQuestions] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizTimer, setQuizTimer] = useState(0);
  const [quizIntervalId, setQuizIntervalId] = useState(null);

  // Doubt states
  const [selectedDoubt, setSelectedDoubt] = useState(null);
  const [newDoubtQuery, setNewDoubtQuery] = useState('');
  const [doubtReplyText, setDoubtReplyText] = useState('');

  // Fee payment states
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('UPI');

  // Assignment mock states
  const [mockFileName, setMockFileName] = useState('');

  // Live class simulation states
  const [activeLiveStream, setActiveLiveStream] = useState(null);

  // Clean up interval on unmount or quiz close
  useEffect(() => {
    return () => {
      if (quizIntervalId) clearInterval(quizIntervalId);
    };
  }, [quizIntervalId]);

  // --- STATS CALCULATION ---
  const myAttendance = attendance.filter(a => a.studentId === currentUser.id);
  const presentCount = myAttendance.filter(a => a.status === 'Present').length;
  const lateCount = myAttendance.filter(a => a.status === 'Late').length;
  const totalDays = myAttendance.length;
  const attendanceRate = totalDays ? Math.round(((presentCount + lateCount * 0.5) / totalDays) * 100) : 100;

  const myFeeRecord = fees.find(f => f.studentId === currentUser.id) || { total: 0, paid: 0, due: 0, transactions: [] };

  // Calculate Average Quiz Score
  const myQuizSubmissions = quizzes.reduce((acc, q) => {
    const sub = q.submissions.find(s => s.studentId === currentUser.id);
    if (sub) acc.push(sub);
    return acc;
  }, []);
  const avgQuizScore = myQuizSubmissions.length
    ? Math.round((myQuizSubmissions.reduce((sum, s) => sum + (s.score / s.total), 0) / myQuizSubmissions.length) * 100)
    : 0;

  // Leaderboard Sorting
  const sortedStudents = [...users]
    .filter(u => u.role === 'student')
    .sort((a, b) => (b.points || 0) - (a.points || 0));

  const myRank = sortedStudents.findIndex(s => s.id === currentUser.id) + 1;

  // --- ACTIONS ---
  const startQuizFlow = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuizQuestions(quiz.questions);
    setQuizAnswers({});
    setQuizTimer(quiz.duration * 60);

    const interval = setInterval(() => {
      setQuizTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Auto submit
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setQuizIntervalId(interval);
  };

  const handleSelectOption = (qIdx, optIdx) => {
    setQuizAnswers({ ...quizAnswers, [qIdx]: optIdx });
  };

  const handleQuizSubmit = () => {
    if (quizIntervalId) clearInterval(quizIntervalId);
    let correctCount = 0;
    currentQuizQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    submitQuizResult(activeQuiz.id, currentUser.id, currentUser.name, correctCount, currentQuizQuestions.length);
    setActiveQuiz(null);
    setActiveTab('overview'); // Go to overview to see updated scores
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const handleAskDoubt = (e) => {
    e.preventDefault();
    if (!newDoubtQuery.trim()) return;
    askDoubt(currentUser.id, currentUser.name, newDoubtQuery);
    setNewDoubtQuery('');
  };

  const handleReplyDoubt = (e) => {
    e.preventDefault();
    if (!doubtReplyText.trim() || !selectedDoubt) return;
    replyDoubt(selectedDoubt.id, currentUser.name, doubtReplyText);
    // Refresh selected doubt details in local UI
    const updated = doubts.find(d => d.id === selectedDoubt.id);
    if (updated) setSelectedDoubt(updated);
    setDoubtReplyText('');
  };

  const handleFeePayment = (e) => {
    e.preventDefault();
    const val = parseFloat(payAmount);
    if (isNaN(val) || val <= 0) return;
    payFee(currentUser.id, val, payMethod);
    setPayAmount('');
  };

  const handleMockUpload = (courseId, assignmentId) => {
    if (!mockFileName.trim()) return;
    submitAssignment(courseId, assignmentId, currentUser.id, currentUser.name, mockFileName);
    setMockFileName('');
  };

  const downloadFileMock = (fileName) => {
    alert(`Downloading ${fileName} ... (Simulated download complete)`);
  };

  return (
    <div className="main-content">
      {/* Quiz Modal */}
      {activeQuiz && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.75)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
        }}>
          <div className="card" style={{ maxWidth: '640px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
              <h3>{activeQuiz.title}</h3>
              <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Clock size={14} /> Time Left: {formatTime(quizTimer)}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {currentQuizQuestions.map((q, idx) => (
                <div key={idx} style={{ borderBottom: idx !== currentQuizQuestions.length - 1 ? '1px solid var(--border-light)' : 'none', paddingBottom: '1rem' }}>
                  <p style={{ fontWeight: '600', marginBottom: '0.75rem' }}>{idx + 1}. {q.question}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                    {q.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(idx, oIdx)}
                        style={{
                          textAlign: 'left',
                          padding: '0.75rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid',
                          borderColor: quizAnswers[idx] === oIdx ? 'var(--primary)' : 'var(--border)',
                          backgroundColor: quizAnswers[idx] === oIdx ? 'var(--primary-light)' : 'white',
                          color: quizAnswers[idx] === oIdx ? 'var(--primary)' : 'var(--text-main)',
                          cursor: 'pointer',
                          fontWeight: quizAnswers[idx] === oIdx ? '600' : '400',
                          transition: 'var(--transition)'
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <button className="btn btn-secondary" onClick={() => { if (quizIntervalId) clearInterval(quizIntervalId); setActiveQuiz(null); }}>
                Cancel Test
              </button>
              <button className="btn btn-primary" onClick={handleQuizSubmit}>
                Submit Answers
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Class Stream Simulation Modal */}
      {activeLiveStream && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: '#090d16', zIndex: 1000,
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#131926', color: 'white', padding: '0.75rem 1.5rem', borderBottom: '1px solid #1e293b' }}>
            <h3 style={{ color: 'white', fontSize: '1.1rem' }}><span className="pulse-icon"></span> LIVE: {activeLiveStream.title} ({activeLiveStream.subject})</h3>
            <button className="btn btn-danger btn-sm" onClick={() => setActiveLiveStream(null)}>Exit Classroom</button>
          </div>
          <div style={{ flexGrow: 1, display: 'grid', gridTemplateColumns: '1fr', lg: '3fr 1fr', gap: '1px', backgroundColor: '#1e293b' }}>
            {/* Stream Video Sim */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0d111a', flexDirection: 'column' }}>
              <div style={{ width: '100%', maxWidth: '640px', aspectRatio: '16/9', backgroundColor: '#161b26', borderRadius: 'var(--radius)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #2e384d', position: 'relative' }}>
                <Video size={48} style={{ color: 'var(--live)', marginBottom: '1rem', animation: 'pulse-border 2s infinite' }} />
                <p style={{ color: 'white', fontWeight: '600' }}>Faculty Whiteboard Stream</p>
                <p style={{ color: 'var(--text-light)', fontSize: '0.8rem' }}>Prof. Krishna is sharing slides on OOP principles...</p>
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', backgroundColor: 'rgba(0,0,0,0.6)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', color: '#10b981' }}>
                  Connected (Low Latency)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Submenu Navigation */}
      <div className="tabs-container">
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); setSelectedCourse(null); }}>Overview</button>
        <button className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`} onClick={() => setActiveTab('courses')}>My Courses</button>
        <button className={`tab-btn ${activeTab === 'live' ? 'active' : ''}`} onClick={() => { setActiveTab('live'); setSelectedCourse(null); }}>Live Classes</button>
        <button className={`tab-btn ${activeTab === 'quizzes' ? 'active' : ''}`} onClick={() => { setActiveTab('quizzes'); setSelectedCourse(null); }}>Quizzes & Tests</button>
        <button className={`tab-btn ${activeTab === 'doubt' ? 'active' : ''}`} onClick={() => { setActiveTab('doubt'); setSelectedCourse(null); }}>Doubt Box</button>
        <button className={`tab-btn ${activeTab === 'fees' ? 'active' : ''}`} onClick={() => { setActiveTab('fees'); setSelectedCourse(null); }}>Fees & Attendance</button>
      </div>

      {/* TABS INNER CONTENT */}
      {activeTab === 'overview' && (
        <div className="grid-gap">
          {/* Analytics Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <div className="card stat-card" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                <Calendar size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">{attendanceRate}%</div>
                <div className="stat-label">Attendance Rate</div>
              </div>
            </div>

            <div className="card stat-card" style={{ borderLeft: '4px solid var(--success)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
                <CheckCircle size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">{avgQuizScore}%</div>
                <div className="stat-label">Avg Quiz Accuracy</div>
              </div>
            </div>

            <div className="card stat-card" style={{ borderLeft: '4px solid var(--live)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--live-light)', color: 'var(--live)' }}>
                <Award size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">{currentUser.points || 0} XP</div>
                <div className="stat-label">Total Points (Rank #{myRank})</div>
              </div>
            </div>

            <div className="card stat-card" style={{ borderLeft: '4px solid var(--warning)' }}>
              <div className="stat-icon" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
                <CreditCard size={24} />
              </div>
              <div className="stat-info">
                <div className="stat-num">₹{myFeeRecord.due}</div>
                <div className="stat-label">Fee Pending</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '2fr 1fr', gap: '1.5rem' }}>
            {/* Announcements Panel */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Latest Announcements</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {announcements
                  .filter(a => a.targetRole === 'all' || a.targetRole === 'students')
                  .map(a => (
                    <div key={a.id} style={{ padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius)', borderLeft: '3px solid var(--primary)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '0.95rem' }}>{a.title}</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{a.date}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{a.content}</p>
                      <div style={{ fontSize: '0.7rem', color: 'var(--primary)', marginTop: '0.25rem', fontWeight: '500' }}>
                        Sender: {a.sender}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Leaderboard Widget */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18} style={{ color: 'var(--warning)' }} /> Leaderboard</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {sortedStudents.slice(0, 5).map((student, idx) => (
                  <div
                    key={student.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: student.id === currentUser.id ? 'var(--primary-light)' : 'transparent',
                      border: student.id === currentUser.id ? '1px solid var(--primary-border)' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontWeight: 'bold', color: idx === 0 ? 'gold' : idx === 1 ? 'silver' : idx === 2 ? '#cd7f32' : 'var(--text-muted)' }}>
                        #{idx + 1}
                      </span>
                      <span style={{ fontSize: '0.875rem', fontWeight: student.id === currentUser.id ? '650' : '450' }}>{student.name}</span>
                    </div>
                    <span className="badge badge-primary">{student.points} XP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COURSES TAB */}
      {activeTab === 'courses' && !selectedCourse && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>My Enrolled Courses</h2>
          <div className="content-grid">
            {courses.map(course => (
              <div key={course.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <img src={course.thumbnail} alt={course.title} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }} />
                <span className="badge badge-primary" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem' }}>{course.subject}</span>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{course.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', flexGrow: 1, marginBottom: '1rem' }}>{course.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}><Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />{course.duration}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => setSelectedCourse(course)}>
                    Access Course <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INDIVIDUAL COURSE DETAIL CONTAINER */}
      {activeTab === 'courses' && selectedCourse && (
        <div className="grid-gap">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedCourse(null); setActiveLecture(null); }}>
              &larr; Back to Courses
            </button>
            <div>
              <h2 style={{ fontSize: '1.35rem' }}>{selectedCourse.title}</h2>
              <span className="badge badge-primary">{selectedCourse.subject} &bull; Instructor: {selectedCourse.teacher}</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '3fr 2fr', gap: '1.5rem' }}>
            {/* Left side: Lectures and Lecture Video Player */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Video Lectures</h3>
                {selectedCourse.lectures.length === 0 ? (
                  <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>No video lectures uploaded yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {selectedCourse.lectures.map((lec, idx) => (
                      <div key={lec.id} style={{ display: 'flex', alignItems: 'center', justifyBreak: 'space-between', padding: '0.75rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexGrow: 1 }}>
                          <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', width: '2rem', height: '2rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 'bold', fontSize: '0.875rem' }}>
                            {idx + 1}
                          </div>
                          <div>
                            <strong style={{ fontSize: '0.875rem', display: 'block' }}>{lec.title}</strong>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>Duration: {lec.duration}</span>
                          </div>
                        </div>
                        <button className="btn btn-primary btn-sm" onClick={() => setActiveLecture(lec)}>
                          <Play size={12} /> Play Lecture
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {activeLecture && (
                <div className="card" style={{ border: '2px solid var(--primary-border)' }}>
                  <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h4 style={{ fontSize: '1rem' }}>Now Playing: {activeLecture.title}</h4>
                    <button className="btn btn-secondary btn-sm" onClick={() => setActiveLecture(null)}>Close Player</button>
                  </div>
                  {/* YouTube Embed Simulation */}
                  <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 'var(--radius-sm)', backgroundColor: 'black' }}>
                    <iframe
                      src={activeLecture.videoUrl}
                      title="Lecture Video"
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </div>

            {/* Right side: Study Notes & Assignments */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Study Notes (PDF Downloads)</h3>
                {selectedCourse.notes.length === 0 ? (
                  <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>No PDFs uploaded yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedCourse.notes.map(note => (
                      <div key={note.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.75rem', backgroundColor: 'var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{note.title} <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>({note.size})</span></span>
                        <button className="btn btn-secondary btn-sm" onClick={() => downloadFileMock(note.title)} style={{ padding: '0.25rem 0.5rem' }}>
                          <Download size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Course Assignments</h3>
                {selectedCourse.assignments.length === 0 ? (
                  <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>No assignments assigned yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {selectedCourse.assignments.map(assign => {
                      const submission = assign.submissions.find(s => s.studentId === currentUser.id);
                      return (
                        <div key={assign.id} style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'white' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <strong style={{ fontSize: '0.9rem' }}>{assign.title}</strong>
                            {submission ? (
                              submission.status === 'Graded' ? (
                                <span className="badge badge-success">Graded: {submission.grade}/{assign.maxMarks}</span>
                              ) : (
                                <span className="badge badge-warning">Submitted</span>
                              )
                            ) : (
                              <span className="badge badge-danger">Pending Submission</span>
                            )}
                          </div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>{assign.description}</p>
                          <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '0.75rem' }}>Due Date: {assign.dueDate}</span>

                          {!submission && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <input
                                type="text"
                                className="form-input"
                                placeholder="Enter solution filename (e.g. answer.py)"
                                value={mockFileName}
                                onChange={(e) => setMockFileName(e.target.value)}
                                style={{ fontSize: '0.8rem', padding: '0.375rem' }}
                              />
                              <button className="btn btn-primary btn-sm" onClick={() => handleMockUpload(selectedCourse.id, assign.id)}>
                                Submit
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIVE CLASSES TAB */}
      {activeTab === 'live' && (
        <div className="grid-gap">
          <h2 style={{ fontSize: '1.5rem' }}>Live Classrooms</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {liveClasses.length === 0 ? (
              <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>No live lectures scheduled.</p>
            ) : (
              liveClasses.map(c => (
                <div key={c.id} className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', borderLeft: c.status === 'live' ? '4px solid var(--danger)' : '4px solid var(--primary)' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem' }}>{c.title}</h3>
                      {c.status === 'live' ? (
                        <span className="badge badge-danger" style={{ animation: 'pulse-border 1.5s infinite' }}>● LIVE NOW</span>
                      ) : (
                        <span className="badge badge-warning">UPCOMING</span>
                      )}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Subject: {c.subject} &bull; Instructor: {c.teacher}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
                      <div>Date: {c.date}</div>
                      <div style={{ color: 'var(--text-muted)' }}><Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />{c.time}</div>
                    </div>
                    {c.status === 'live' ? (
                      <button className="btn btn-danger" onClick={() => setActiveLiveStream(c)}>Join Lecture</button>
                    ) : (
                      <button className="btn btn-secondary" disabled>Waiting Room</button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* MCQ QUIZZES TAB */}
      {activeTab === 'quizzes' && (
        <div className="grid-gap">
          <h2 style={{ fontSize: '1.5rem' }}>Online Quiz & Test Series</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {quizzes.map(quiz => {
              const submission = quiz.submissions.find(s => s.studentId === currentUser.id);
              return (
                <div key={quiz.id} className="card" style={{ display: 'flex', justifyBreak: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{quiz.title}</h3>
                    <span className="badge badge-primary" style={{ marginRight: '0.5rem' }}>{quiz.subject}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Duration: {quiz.duration} mins</span>
                  </div>
                  <div>
                    {submission ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Attempted on: {submission.date}</span>
                        <span className="badge badge-success" style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}>Score: {submission.score} / {submission.total}</span>
                      </div>
                    ) : (
                      <button className="btn btn-primary" onClick={() => startQuizFlow(quiz)}>
                        Start Quiz Test
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* DOUBT SOLVING CHAT TAB */}
      {activeTab === 'doubt' && (
        <div className="grid-gap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Doubt Solving Forum</h2>
            <button className="btn btn-primary btn-sm" onClick={() => setSelectedDoubt(null)}>
              <Plus size={14} /> New Query
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1fr 2fr', gap: '1.5rem', minHeight: '400px' }}>
            {/* Left Column: Doubt List */}
            <div className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h4 style={{ fontSize: '0.95rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>My Support Tickets</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto', maxHeight: '380px' }}>
                {doubts
                  .filter(d => d.studentId === currentUser.id)
                  .map(d => (
                    <div
                      key={d.id}
                      onClick={() => setSelectedDoubt(d)}
                      style={{
                        padding: '0.75rem',
                        backgroundColor: selectedDoubt?.id === d.id ? 'var(--primary-light)' : 'var(--bg-main)',
                        border: '1px solid',
                        borderColor: selectedDoubt?.id === d.id ? 'var(--primary-border)' : 'var(--border-light)',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        transition: 'var(--transition)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>DOUBT #{d.id.slice(-4)}</span>
                        {d.status === 'Resolved' ? (
                          <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>RESOLVED</span>
                        ) : (
                          <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>OPEN</span>
                        )}
                      </div>
                      <p style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {d.query}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Right Column: Chat Window or New Doubt Form */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              {selectedDoubt ? (
                <>
                  <div style={{ display: 'flex', justifyBreakpoint: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                    <div>
                      <strong style={{ fontSize: '0.95rem' }}>Doubt Thread</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Status: {selectedDoubt.status}</div>
                    </div>
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelectedDoubt(null)}>Close</button>
                  </div>

                  {/* Chat Messages */}
                  <div style={{ flexGrow: 1, overflowY: 'auto', maxHeight: '250px', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem', paddingRight: '0.5rem' }}>
                    {selectedDoubt.replies.map((rep, rIdx) => {
                      const isMe = rep.sender === currentUser.name;
                      return (
                        <div key={rIdx} style={{
                          alignSelf: isMe ? 'flex-end' : 'flex-start',
                          backgroundColor: isMe ? 'var(--primary-light)' : 'var(--border-light)',
                          color: 'var(--text-main)',
                          padding: '0.5rem 0.85rem',
                          borderRadius: 'var(--radius-sm)',
                          maxWidth: '80%',
                          fontSize: '0.85rem'
                        }}>
                          <div style={{ fontSize: '0.65rem', fontWeight: 'bold', color: isMe ? 'var(--primary)' : 'var(--text-muted)', marginBottom: '0.125rem' }}>
                            {rep.sender}
                          </div>
                          <div>{rep.text}</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Chat Input */}
                  <form onSubmit={handleReplyDoubt} style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Type your reply here..."
                      value={doubtReplyText}
                      onChange={(e) => setDoubtReplyText(e.target.value)}
                      style={{ fontSize: '0.85rem' }}
                      required
                    />
                    <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem' }}>
                      <Send size={16} />
                    </button>
                  </form>
                </>
              ) : (
                <form onSubmit={handleAskDoubt} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center', height: '100%' }}>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Ask standard doubt query</h3>
                  <div className="form-group">
                    <label className="form-label">Explain your problem in detail</label>
                    <textarea
                      className="form-input"
                      rows="4"
                      placeholder="Describe what python code or oops logic you are facing trouble with..."
                      value={newDoubtQuery}
                      onChange={(e) => setNewDoubtQuery(e.target.value)}
                      style={{ resize: 'none' }}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary align-self-start">
                    Submit Doubt Ticket
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FEES AND ATTENDANCE TAB */}
      {activeTab === 'fees' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', md: '1fr 1fr', gap: '1.5rem' }}>
            {/* Fees Panel */}
            <div className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CreditCard size={18} /> Fee Statement</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                <div style={{ backgroundColor: 'var(--bg-main)', padding: '0.5rem', borderRadius: '4px' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>Total Fee</span>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>₹{myFeeRecord.total}</div>
                </div>
                <div style={{ backgroundColor: 'var(--success-light)', padding: '0.5rem', borderRadius: '4px' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--success)' }}>Paid</span>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--success)' }}>₹{myFeeRecord.paid}</div>
                </div>
                <div style={{ backgroundColor: 'var(--warning-light)', padding: '0.5rem', borderRadius: '4px' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--warning)' }}>Due</span>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--warning)' }}>₹{myFeeRecord.due}</div>
                </div>
              </div>

              {myFeeRecord.due > 0 ? (
                <form onSubmit={handleFeePayment} style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                  <h4 style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>Quick Pay Due Fees</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '0.5rem' }}>
                    <input
                      type="number"
                      className="form-input"
                      placeholder="Amount (₹)"
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      style={{ fontSize: '0.85rem' }}
                      max={myFeeRecord.due}
                      required
                    />
                    <select
                      className="form-input"
                      value={payMethod}
                      onChange={(e) => setPayMethod(e.target.value)}
                      style={{ fontSize: '0.85rem' }}
                    >
                      <option value="UPI">UPI</option>
                      <option value="Card">Card</option>
                      <option value="Netbanking">Netbanking</option>
                    </select>
                    <button type="submit" className="btn btn-primary btn-sm">Pay Now</button>
                  </div>
                </form>
              ) : (
                <div className="badge badge-success" style={{ display: 'flex', width: '100%', justifyContent: 'center', padding: '0.5rem', fontSize: '0.85rem' }}>
                  All Fees Paid! Excellent.
                </div>
              )}
            </div>

            {/* Attendance List */}
            <div className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={18} /> Attendance Log</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '250px', overflowY: 'auto' }}>
                {myAttendance.length === 0 ? (
                  <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>No attendance logged yet.</p>
                ) : (
                  myAttendance.map((a, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                      <strong style={{ fontSize: '0.875rem' }}>{a.date}</strong>
                      <span className={`badge ${a.status === 'Present' ? 'badge-success' : a.status === 'Late' ? 'badge-warning' : 'badge-danger'}`}>
                        {a.status.toUpperCase()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Transactions History */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Payment Receipts</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Transaction ID</th>
                    <th>Payment Method</th>
                    <th>Amount Paid</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myFeeRecord.transactions.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', padding: '1.5rem' }}>No payments recorded.</td>
                    </tr>
                  ) : (
                    myFeeRecord.transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td>{tx.date}</td>
                        <td>{tx.id}</td>
                        <td>{tx.method}</td>
                        <td>₹{tx.amount}</td>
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
    </div>
  );
}
