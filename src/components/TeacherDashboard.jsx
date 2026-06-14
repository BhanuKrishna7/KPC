import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import {
  BookOpen, Video, FileText, CheckSquare, Users, MessageSquare, Plus,
  Trash2, Send, Edit, Award, HelpCircle, UserCheck, Calendar
} from 'lucide-react';

export default function TeacherDashboard() {
  const {
    courses, liveClasses, doubts, users, attendance, addCourse, addLecture,
    addNote, addAssignment, gradeAssignment, scheduleLiveClass, startLiveClass,
    endLiveClass, deleteLiveClass, markAttendance, replyDoubt, addQuiz
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState(courses[0] || null);

  // --- FORM STATES ---
  // Add Course
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSubject, setCourseSubject] = useState('Python Core');
  const [courseDesc, setCourseDesc] = useState('');
  const [courseDur, setCourseDur] = useState('');

  // Add Lecture
  const [lectureTitle, setLectureTitle] = useState('');
  const [lectureDur, setLectureDur] = useState('');
  const [lectureUrl, setLectureUrl] = useState('');

  // Add Note
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSize, setNoteSize] = useState('1.5 MB');

  // Add Assignment
  const [assignTitle, setAssignTitle] = useState('');
  const [assignDesc, setAssignDesc] = useState('');
  const [assignDueDate, setAssignDueDate] = useState('');
  const [assignMaxMarks, setAssignMaxMarks] = useState('100');

  // Add Quiz
  const [quizTitle, setQuizTitle] = useState('');
  const [quizSubject, setQuizSubject] = useState('Python Arrays');
  const [quizDur, setQuizDur] = useState('15');
  const [quizQuestions, setQuizQuestions] = useState([
    { question: '', options: ['', '', '', ''], correctIndex: 0 }
  ]);

  // Schedule Live Class
  const [liveTitle, setLiveTitle] = useState('');
  const [liveSub, setLiveSub] = useState('Python OOPs');
  const [liveDate, setLiveDate] = useState('');
  const [liveTime, setLiveTime] = useState('');

  // Attendance
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState({});

  // Doubts
  const [selectedDoubt, setSelectedDoubt] = useState(null);
  const [doubtReply, setDoubtReply] = useState('');

  // Grading
  const [gradeScore, setGradeScore] = useState('');

  // --- HANDLERS ---
  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;
    addCourse(courseTitle, courseSubject, courseDesc, courseDur);
    setCourseTitle('');
    setCourseDesc('');
    setCourseDur('');
  };

  const handleAddLecture = (e) => {
    e.preventDefault();
    if (!lectureTitle.trim() || !selectedCourse) return;
    addLecture(selectedCourse.id, lectureTitle, lectureDur, lectureUrl);
    setLectureTitle('');
    setLectureDur('');
    setLectureUrl('');
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !selectedCourse) return;
    addNote(selectedCourse.id, noteTitle, noteSize);
    setNoteTitle('');
  };

  const handleAddAssignment = (e) => {
    e.preventDefault();
    if (!assignTitle.trim() || !selectedCourse) return;
    addAssignment(selectedCourse.id, assignTitle, assignDesc, assignDueDate, assignMaxMarks);
    setAssignTitle('');
    setAssignDesc('');
    setAssignDueDate('');
    setAssignMaxMarks('100');
  };

  const handleCreateQuiz = (e) => {
    e.preventDefault();
    if (!quizTitle.trim()) return;
    addQuiz(quizTitle, quizSubject, quizDur, quizQuestions);
    setQuizTitle('');
    setQuizQuestions([{ question: '', options: ['', '', '', ''], correctIndex: 0 }]);
    setActiveTab('grading'); // Switch to view tests
  };

  const handleAddQuizQuestion = () => {
    setQuizQuestions([...quizQuestions, { question: '', options: ['', '', '', ''], correctIndex: 0 }]);
  };

  const handleQuizQuestionChange = (qIdx, field, val) => {
    const updated = [...quizQuestions];
    updated[qIdx][field] = val;
    setQuizQuestions(updated);
  };

  const handleQuizOptionChange = (qIdx, optIdx, val) => {
    const updated = [...quizQuestions];
    updated[qIdx].options[optIdx] = val;
    setQuizQuestions(updated);
  };

  const handleScheduleLive = (e) => {
    e.preventDefault();
    if (!liveTitle.trim()) return;
    scheduleLiveClass(liveTitle, liveSub, liveTime, liveDate);
    setLiveTitle('');
    setLiveDate('');
    setLiveTime('');
  };

  const handleSaveAttendance = () => {
    markAttendance(attendanceDate, attendanceRecords);
    alert('Attendance saved successfully!');
  };

  const handleAttendanceSelect = (studentId, status) => {
    setAttendanceRecords({ ...attendanceRecords, [studentId]: status });
  };

  const handleReplyDoubt = (e) => {
    e.preventDefault();
    if (!doubtReply.trim() || !selectedDoubt) return;
    replyDoubt(selectedDoubt.id, 'Prof. Krishna Kumar', doubtReply);
    const updated = doubts.find(d => d.id === selectedDoubt.id);
    if (updated) setSelectedDoubt(updated);
    setDoubtReply('');
  };

  const handleGradeSubmit = (courseId, assignmentId, studentId) => {
    if (!gradeScore) return;
    gradeAssignment(courseId, assignmentId, studentId, gradeScore);
    setGradeScore('');
  };

  const students = users.filter(u => u.role === 'student');

  return (
    <div className="main-content">
      {/* Tab Navigation */}
      <div className="tabs-container">
        <button className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`} onClick={() => setActiveTab('courses')}>Course Editor</button>
        <button className={`tab-btn ${activeTab === 'live' ? 'active' : ''}`} onClick={() => setActiveTab('live')}>Live Classes</button>
        <button className={`tab-btn ${activeTab === 'grading' ? 'active' : ''}`} onClick={() => setActiveTab('grading')}>Grading & Quizzes</button>
        <button className={`tab-btn ${activeTab === 'attendance' ? 'active' : ''}`} onClick={() => setActiveTab('attendance')}>Attendance Grid</button>
        <button className={`tab-btn ${activeTab === 'doubts' ? 'active' : ''}`} onClick={() => setActiveTab('doubts')}>Doubt Resolves</button>
      </div>

      {/* TABS INNER PANELS */}

      {/* COURSE EDITOR TAB */}
      {activeTab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1fr 2fr', gap: '1.5rem' }}>
          {/* Left Panel: Course list & Add Course */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>My Courses</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {courses.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCourse(c)}
                    className={`btn btn-sm btn-full ${selectedCourse?.id === c.id ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ justifyContent: 'flex-start', padding: '0.75rem' }}
                  >
                    <BookOpen size={16} />
                    <div style={{ textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Create New Course</h3>
              <form onSubmit={handleCreateCourse}>
                <div className="form-group">
                  <label className="form-label">Course Title</label>
                  <input type="text" className="form-input" placeholder="e.g. Django Framework Fundamentals" value={courseTitle} onChange={e => setCourseTitle(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select className="form-input" value={courseSubject} onChange={e => setCourseSubject(e.target.value)}>
                    <option value="Python Core">Python Core</option>
                    <option value="Python Advanced">Python Advanced</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Machine Learning">Machine Learning</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <input type="text" className="form-input" placeholder="e.g. 6 weeks" value={courseDur} onChange={e => setCourseDur(e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Course Summary</label>
                  <textarea className="form-input" rows="2" placeholder="Brief outline..." value={courseDesc} onChange={e => setCourseDesc(e.target.value)} style={{ resize: 'none' }}></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full"><Plus size={16} /> Create Course</button>
              </form>
            </div>
          </div>

          {/* Right Panel: Selected Course Details & Updates */}
          {selectedCourse ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>{selectedCourse.title}</h2>
                <span className="badge badge-primary">{selectedCourse.subject} &bull; Duration: {selectedCourse.duration}</span>
              </div>

              {/* Add Material Forms */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', md: '1fr 1fr', gap: '1.5rem' }}>
                {/* Add Lecture */}
                <div className="card">
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Video size={18} /> Add Video Lecture</h3>
                  <form onSubmit={handleAddLecture}>
                    <div className="form-group">
                      <label className="form-label">Lecture Title</label>
                      <input type="text" className="form-input" placeholder="e.g. Threading and Multiprocessing" value={lectureTitle} onChange={e => setLectureTitle(e.target.value)} required />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '0.5rem' }}>
                      <div className="form-group">
                        <label className="form-label">Duration</label>
                        <input type="text" className="form-input" placeholder="e.g. 45 mins" value={lectureDur} onChange={e => setLectureDur(e.target.value)} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Video URL</label>
                        <input type="text" className="form-input" placeholder="YouTube URL" value={lectureUrl} onChange={e => setLectureUrl(e.target.value)} required />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm btn-full">Publish Lecture</button>
                  </form>
                </div>

                {/* Add Note & PDFs */}
                <div className="card">
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={18} /> Add Study Notes</h3>
                  <form onSubmit={handleAddNote}>
                    <div className="form-group">
                      <label className="form-label">Notes Document Title</label>
                      <input type="text" className="form-input" placeholder="e.g. Multithreading Handouts" value={noteTitle} onChange={e => setNoteTitle(e.target.value)} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">File Size (Mock)</label>
                      <input type="text" className="form-input" placeholder="e.g. 1.8 MB" value={noteSize} onChange={e => setNoteSize(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm btn-full">Upload Note</button>
                  </form>
                </div>
              </div>

              {/* Add Assignment */}
              <div className="card">
                <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckSquare size={18} /> Add Assignment</h3>
                <form onSubmit={handleAddAssignment} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ gridColumn: 'span 2' }} className="form-group">
                    <label className="form-label">Assignment Title</label>
                    <input type="text" className="form-input" placeholder="e.g. Assignment 2: File IO Parser" value={assignTitle} onChange={e => setAssignTitle(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Due Date</label>
                    <input type="date" className="form-input" value={assignDueDate} onChange={e => setAssignDueDate(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Max Marks</label>
                    <input type="number" className="form-input" placeholder="100" value={assignMaxMarks} onChange={e => setAssignMaxMarks(e.target.value)} required />
                  </div>
                  <div style={{ gridColumn: 'span 2' }} className="form-group">
                    <label className="form-label">Instruction Details</label>
                    <textarea className="form-input" rows="2" placeholder="Write requirements..." value={assignDesc} onChange={e => setAssignDesc(e.target.value)} style={{ resize: 'none' }}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm" style={{ gridColumn: 'span 2' }}>Publish Assignment</button>
                </form>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
              No course selected. Create one to get started.
            </div>
          )}
        </div>
      )}

      {/* LIVE CLASSES TAB */}
      {activeTab === 'live' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1fr 1.5fr', gap: '1.5rem' }}>
          {/* Schedule Form */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Schedule Live Stream</h3>
            <form onSubmit={handleScheduleLive}>
              <div className="form-group">
                <label className="form-label">Session Topic</label>
                <input type="text" className="form-input" placeholder="e.g. Generators & Iterators Deep Dive" value={liveTitle} onChange={e => setLiveTitle(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input type="text" className="form-input" placeholder="e.g. Advanced Python" value={liveSub} onChange={e => setLiveSub(e.target.value)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input type="date" className="form-input" value={liveDate} onChange={e => setLiveDate(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Time</label>
                  <input type="time" className="form-input" value={liveTime} onChange={e => setLiveTime(e.target.value)} required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-full">Schedule Class</button>
            </form>
          </div>

          {/* Scheduled stream log */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Live Streams Schedule</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {liveClasses.length === 0 ? (
                <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>No lectures scheduled.</p>
              ) : (
                liveClasses.map(c => (
                  <div key={c.id} style={{ border: '1px solid var(--border)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <strong style={{ fontSize: '0.9rem' }}>{c.title}</strong>
                        {c.status === 'live' ? (
                          <span className="badge badge-danger">LIVE</span>
                        ) : c.status === 'ended' ? (
                          <span className="badge badge-secondary">ENDED</span>
                        ) : (
                          <span className="badge badge-primary">UPCOMING</span>
                        )}
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.date} &bull; {c.time} &bull; {c.subject}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {c.status === 'upcoming' && (
                        <button className="btn btn-primary btn-sm" onClick={() => startLiveClass(c.id)}>Start</button>
                      )}
                      {c.status === 'live' && (
                        <button className="btn btn-secondary btn-sm" onClick={() => endLiveClass(c.id)}>End</button>
                      )}
                      <button className="btn btn-danger btn-sm" onClick={() => deleteLiveClass(c.id)} style={{ padding: '0.25rem' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* GRADING & QUIZZES TAB */}
      {activeTab === 'grading' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Assignment Submissions List */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Pending Student Assignment Grading</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Assignment Name</th>
                    <th>Student Name</th>
                    <th>Solution File</th>
                    <th>Submitted Date</th>
                    <th>Grade / Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.flatMap(c => c.assignments.flatMap(a => a.submissions.map(sub => ({
                    courseId: c.id,
                    courseTitle: c.title,
                    assignmentId: a.id,
                    assignmentTitle: a.title,
                    maxMarks: a.maxMarks,
                    ...sub
                  })))).length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem' }}>No student submissions recorded.</td>
                    </tr>
                  ) : (
                    courses.flatMap(c => c.assignments.flatMap(a => a.submissions.map(sub => ({
                      courseId: c.id,
                      courseTitle: c.title,
                      assignmentId: a.id,
                      assignmentTitle: a.title,
                      maxMarks: a.maxMarks,
                      ...sub
                    })))).map((sub, idx) => (
                      <tr key={idx}>
                        <td>{sub.courseTitle}</td>
                        <td>{sub.assignmentTitle}</td>
                        <td>{sub.studentName}</td>
                        <td><a href="#" onClick={(e) => { e.preventDefault(); alert(`Reading student file: ${sub.fileName}`); }} style={{ color: 'var(--primary)', fontWeight: '500' }}>{sub.fileName}</a></td>
                        <td>{sub.submittedAt}</td>
                        <td>
                          {sub.status === 'Graded' ? (
                            <span className="badge badge-success">Graded: {sub.grade}/{sub.maxMarks}</span>
                          ) : (
                            <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                              <input
                                type="number"
                                className="form-input"
                                placeholder={`Max: ${sub.maxMarks}`}
                                value={gradeScore}
                                onChange={e => setGradeScore(e.target.value)}
                                style={{ width: '80px', padding: '0.25rem', fontSize: '0.8rem' }}
                              />
                              <button
                                className="btn btn-primary btn-sm"
                                onClick={() => handleGradeSubmit(sub.courseId, sub.assignmentId, sub.studentId)}
                              >
                                Grade
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Test / MCQ Creator */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>MCQ Quiz Creator</h3>
            <form onSubmit={handleCreateQuiz} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Quiz Name</label>
                  <input type="text" className="form-input" placeholder="e.g. Lists Iteration Quiz" value={quizTitle} onChange={e => setQuizTitle(e.target.value)} required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Subject</label>
                  <input type="text" className="form-input" value={quizSubject} onChange={e => setQuizSubject(e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Duration (mins)</label>
                  <input type="number" className="form-input" value={quizDur} onChange={e => setQuizDur(e.target.value)} />
                </div>
              </div>

              {/* Questions Area */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                {quizQuestions.map((q, qIdx) => (
                  <div key={qIdx} style={{ backgroundColor: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <strong style={{ fontSize: '0.9rem' }}>Question #{qIdx + 1}</strong>
                      {quizQuestions.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => setQuizQuestions(quizQuestions.filter((_, i) => i !== qIdx))}
                          style={{ padding: '0.25rem 0.5rem' }}
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="form-group">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Enter the question query..."
                        value={q.question}
                        onChange={e => handleQuizQuestionChange(qIdx, 'question', e.target.value)}
                        required
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{String.fromCharCode(65 + oIdx)}.</span>
                          <input
                            type="text"
                            className="form-input"
                            placeholder={`Option ${oIdx + 1}`}
                            value={opt}
                            onChange={e => handleQuizOptionChange(qIdx, oIdx, e.target.value)}
                            style={{ fontSize: '0.8rem', padding: '0.375rem' }}
                            required
                          />
                        </div>
                      ))}
                    </div>

                    <div className="form-group" style={{ marginBottom: 0, maxWidth: '240px' }}>
                      <label className="form-label">Correct Option</label>
                      <select
                        className="form-input"
                        value={q.correctIndex}
                        onChange={e => handleQuizQuestionChange(qIdx, 'correctIndex', parseInt(e.target.value))}
                        style={{ fontSize: '0.8rem', padding: '0.375rem' }}
                      >
                        <option value="0">Option A</option>
                        <option value="1">Option B</option>
                        <option value="2">Option C</option>
                        <option value="3">Option D</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-start' }}>
                <button type="button" className="btn btn-secondary" onClick={handleAddQuizQuestion}>
                  + Add Question Item
                </button>
                <button type="submit" className="btn btn-primary">
                  Publish Quiz Test
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ATTENDANCE TAB */}
      {activeTab === 'attendance' && (
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><UserCheck size={20} /> Mark Student Attendance</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem' }}>Select Date:</span>
              <input
                type="date"
                className="form-input"
                value={attendanceDate}
                onChange={e => setAttendanceDate(e.target.value)}
                style={{ width: '160px', padding: '0.375rem' }}
              />
            </div>
          </div>

          <div className="table-container" style={{ marginBottom: '1.5rem' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Class / Section</th>
                  <th>Attendance Status Selection</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => {
                  const currentStatus = attendanceRecords[student.id] ||
                    attendance.find(a => a.studentId === student.id && a.date === attendanceDate)?.status || 'Present';
                  return (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td><strong>{student.name}</strong></td>
                      <td>{student.class} ({student.batch})</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.35rem' }}>
                          <button
                            type="button"
                            className={`btn btn-sm ${currentStatus === 'Present' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => handleAttendanceSelect(student.id, 'Present')}
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            className={`btn btn-sm ${currentStatus === 'Absent' ? 'btn-danger' : 'btn-secondary'}`}
                            onClick={() => handleAttendanceSelect(student.id, 'Absent')}
                          >
                            Absent
                          </button>
                          <button
                            type="button"
                            className={`btn btn-sm ${currentStatus === 'Late' ? 'btn-secondary' : 'btn-secondary'}`}
                            style={{
                              backgroundColor: currentStatus === 'Late' ? 'var(--warning)' : '',
                              color: currentStatus === 'Late' ? 'white' : ''
                            }}
                            onClick={() => handleAttendanceSelect(student.id, 'Late')}
                          >
                            Late
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button className="btn btn-primary" onClick={handleSaveAttendance}>
            Save All Log Records
          </button>
        </div>
      )}

      {/* DOUBTS SOLVER TAB */}
      {activeTab === 'doubts' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', lg: '1fr 2fr', gap: '1.5rem', minHeight: '400px' }}>
          {/* Support Ticket list */}
          <div className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '0.95rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Student Help Tickets</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto', maxHeight: '380px' }}>
              {doubts.map(d => (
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
                    <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{d.studentName}</span>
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

          {/* Active Chat reply pane */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            {selectedDoubt ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                  <div>
                    <strong style={{ fontSize: '0.95rem' }}>Student Doubt Chat: {selectedDoubt.studentName}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Ticket status: {selectedDoubt.status}</div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => setSelectedDoubt(null)}>Close</button>
                </div>

                {/* Messages */}
                <div style={{ flexGrow: 1, overflowY: 'auto', maxHeight: '250px', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem', paddingRight: '0.5rem' }}>
                  {selectedDoubt.replies.map((rep, rIdx) => {
                    const isStaff = rep.sender === 'Prof. Krishna Kumar';
                    return (
                      <div key={rIdx} style={{
                        alignSelf: isStaff ? 'flex-end' : 'flex-start',
                        backgroundColor: isStaff ? 'var(--primary-light)' : 'var(--border-light)',
                        color: 'var(--text-main)',
                        padding: '0.5rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        maxWidth: '80%',
                        fontSize: '0.85rem'
                      }}>
                        <div style={{ fontSize: '0.65rem', fontWeight: 'bold', color: isStaff ? 'var(--primary)' : 'var(--text-muted)', marginBottom: '0.125rem' }}>
                          {rep.sender}
                        </div>
                        <div>{rep.text}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Answer inputs */}
                <form onSubmit={handleReplyDoubt} style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Type professional reply..."
                    value={doubtReply}
                    onChange={(e) => setDoubtReply(e.target.value)}
                    style={{ fontSize: '0.85rem' }}
                    required
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem' }}>
                    <Send size={16} />
                  </button>
                </form>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-light)' }}>
                <HelpCircle size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
                Select a doubt ticket thread from the left list to answer.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
