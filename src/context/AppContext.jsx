import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// Helper to load state from localStorage or use defaults
const getLocalState = (key, defaultValue) => {
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing localstorage state for " + key, e);
    }
  }
  return defaultValue;
};

export const AppProvider = ({ children }) => {
  // --- MOCK SEED DATA ---
  const initialUsers = [
    { id: 'u1', name: 'Admin Principal', email: 'admin@krishnacoachinginstitute.com', password: 'admin123', role: 'admin' },
    { id: 'u2', name: 'Prof. Krishna Kumar', email: 'teacher@krishnacoachinginstitute.com', password: 'teacher123', role: 'teacher' },
    { id: 'u3', name: 'Aarav Sharma', email: 'student@krishnacoachinginstitute.com', password: 'student123', role: 'student', class: 'Class 12', batch: 'Python Pro Batch', points: 120 },
    { id: 'u4', name: 'Priya Patel', email: 'student2@krishnacoachinginstitute.com', password: 'student123', role: 'student', class: 'Class 12', batch: 'Python Pro Batch', points: 250 },
    { id: 'u5', name: 'Rohan Verma', email: 'student3@krishnacoachinginstitute.com', password: 'student123', role: 'student', class: 'Class 11', batch: 'Core Python Batch', points: 180 },
    { id: 'u6', name: 'Sneha Reddy', email: 'student4@krishnacoachinginstitute.com', password: 'student123', role: 'student', class: 'Class 12', batch: 'Python Pro Batch', points: 90 }
  ];

  const initialCourses = [
    {
      id: 'c1',
      title: 'Python Basics & OOPs Concepts',
      subject: 'Python Core',
      teacher: 'Prof. Krishna Kumar',
      description: 'Master variables, loops, lists, dictionaries, functions, and Object-Oriented programming in Python from scratch.',
      thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400',
      duration: '8 weeks',
      lectures: [
        { id: 'l1', title: 'Introduction to Python & Variables', duration: '45 mins', videoUrl: 'https://www.youtube.com/embed/kqtD5eraMx8' },
        { id: 'l2', title: 'Control Flow: If Statements & Loops', duration: '50 mins', videoUrl: 'https://www.youtube.com/embed/8DvywoWv6fI' },
        { id: 'l3', title: 'Functions, Scope & Recursion', duration: '60 mins', videoUrl: 'https://www.youtube.com/embed/9Os0o3wzS_I' }
      ],
      notes: [
        { id: 'n1', title: 'Python Variables & Syntax Handout', size: '1.2 MB', fileUrl: 'python-basics.pdf' },
        { id: 'n2', title: 'OOPs Principles Cheat Sheet', size: '850 KB', fileUrl: 'python-oops.pdf' }
      ],
      assignments: [
        {
          id: 'a1',
          title: 'Assignment 1: Terminal Calculator',
          description: 'Build a menu-driven calculator with arithmetic, exponents, and history tracking.',
          dueDate: '2026-06-25',
          maxMarks: 50,
          submissions: [
            { studentId: 'u3', studentName: 'Aarav Sharma', fileName: 'aarav_calc.py', status: 'Graded', grade: 45, submittedAt: '2026-06-12' },
            { studentId: 'u4', studentName: 'Priya Patel', fileName: 'priya_calc.py', status: 'Submitted', grade: null, submittedAt: '2026-06-13' }
          ]
        }
      ]
    },
    {
      id: 'c2',
      title: 'Advanced Data Structures & Algorithms',
      subject: 'Python Advanced',
      teacher: 'Prof. Krishna Kumar',
      description: 'Deep dive into stacks, queues, linked lists, trees, graphs, sorting, and binary search implementations using Python.',
      thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400',
      duration: '10 weeks',
      lectures: [
        { id: 'l4', title: 'Implementing Custom Stacks & Queues', duration: '55 mins', videoUrl: 'https://www.youtube.com/embed/9Os0o3wzS_I' }
      ],
      notes: [
        { id: 'n3', title: 'Big-O Cheat Sheet', size: '1.4 MB', fileUrl: 'big-o.pdf' }
      ],
      assignments: []
    }
  ];

  const initialLiveClasses = [
    { id: 'lv1', title: 'Live Session: OOPs Polymorphism & Inheritance', subject: 'Python Core', teacher: 'Prof. Krishna Kumar', date: '2026-06-14', time: '14:30', status: 'live' },
    { id: 'lv2', title: 'Advanced Decorators & Generators', subject: 'Python Advanced', teacher: 'Prof. Krishna Kumar', date: '2026-06-15', time: '11:00', status: 'upcoming' }
  ];

  const initialQuizzes = [
    {
      id: 'q1',
      title: 'Quiz 1: Python Basics & Syntax',
      subject: 'Variables & Data Types',
      duration: 10, // minutes
      questions: [
        {
          question: 'What is the output of print(type(1 / 2)) in Python 3?',
          options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'numeric'>"],
          correctIndex: 1
        },
        {
          question: 'Which of the following is NOT a valid variable name in Python?',
          options: ['my_var', '_var2', '2myvar', 'myVar'],
          correctIndex: 2
        },
        {
          question: 'Which keyword is used to start a function definition?',
          options: ['func', 'define', 'def', 'function'],
          correctIndex: 2
        },
        {
          question: 'How do you create a multiline comment in Python?',
          options: ['// comment', '/* comment */', '""" comment """', '# comment'],
          correctIndex: 2
        }
      ],
      submissions: [
        { studentId: 'u4', studentName: 'Priya Patel', score: 4, total: 4, date: '2026-06-12' },
        { studentId: 'u5', studentName: 'Rohan Verma', score: 3, total: 4, date: '2026-06-13' }
      ]
    },
    {
      id: 'q2',
      title: 'Quiz 2: Lists & Tuples Operations',
      subject: 'Python Collections',
      duration: 15,
      questions: [
        {
          question: 'Which list method is used to insert an item at a specific position?',
          options: ['append()', 'insert()', 'add()', 'push()'],
          correctIndex: 1
        },
        {
          question: 'What is the difference between lists and tuples?',
          options: ['Lists are mutable, tuples are immutable', 'Tuples are mutable, lists are immutable', 'Lists hold floats, tuples hold strings', 'No difference'],
          correctIndex: 0
        }
      ],
      submissions: []
    }
  ];

  const initialAttendance = [
    { studentId: 'u3', date: '2026-06-10', status: 'Present' },
    { studentId: 'u3', date: '2026-06-11', status: 'Present' },
    { studentId: 'u3', date: '2026-06-12', status: 'Late' },
    { studentId: 'u3', date: '2026-06-13', status: 'Present' },
    { studentId: 'u4', date: '2026-06-13', status: 'Present' },
    { studentId: 'u5', date: '2026-06-13', status: 'Absent' },
    { studentId: 'u6', date: '2026-06-13', status: 'Present' }
  ];

  const initialFees = [
    { studentId: 'u3', studentName: 'Aarav Sharma', total: 25000, paid: 15000, due: 10000, transactions: [
      { id: 't1', date: '2026-06-01', amount: 10000, method: 'UPI', status: 'Approved' },
      { id: 't2', date: '2026-06-10', amount: 5000, method: 'Card', status: 'Approved' }
    ]},
    { studentId: 'u4', studentName: 'Priya Patel', total: 25000, paid: 25000, due: 0, transactions: [
      { id: 't3', date: '2026-06-02', amount: 25000, method: 'Netbanking', status: 'Approved' }
    ]},
    { studentId: 'u5', studentName: 'Rohan Verma', total: 20000, paid: 10000, due: 10000, transactions: [
      { id: 't4', date: '2026-06-05', amount: 10000, method: 'UPI', status: 'Approved' }
    ]},
    { studentId: 'u6', studentName: 'Sneha Reddy', total: 25000, paid: 5000, due: 20000, transactions: [
      { id: 't5', date: '2026-06-08', amount: 5000, method: 'Cash', status: 'Approved' }
    ]}
  ];

  const initialAnnouncements = [
    { id: 'an1', title: 'Welcome to Krishna Coaching Institute!', content: 'Welcome students and faculty to our new portal. Please check the dashboard regularly for lecture schedules, notes, and quiz schedules.', date: '2026-06-10', sender: 'Admin Principal', targetRole: 'all' },
    { id: 'an2', title: 'Upcoming Live Session on Decorators', content: 'Be ready for a live coding session tomorrow. We will learn closures and custom function decorator architectures.', date: '2026-06-13', sender: 'Prof. Krishna Kumar', targetRole: 'students' }
  ];

  const initialDoubts = [
    {
      id: 'd1',
      studentId: 'u3',
      studentName: 'Aarav Sharma',
      query: 'What is the main difference between staticmethod and classmethod in Python classes?',
      status: 'Resolved',
      timestamp: '2026-06-12T14:30:00Z',
      replies: [
        { sender: 'Aarav Sharma', text: 'Struggling with memory footprint and custom constructors here.', timestamp: '2026-06-12T14:30:00Z' },
        { sender: 'Prof. Krishna Kumar', text: 'classmethod receives the class object (cls) as its first argument, allowing factory operations. staticmethod does not receive class or instance arguments, acting like a normal function inside a namespace.', timestamp: '2026-06-12T16:00:00Z' }
      ]
    },
    {
      id: 'd2',
      studentId: 'u5',
      studentName: 'Rohan Verma',
      query: 'How does memory management work for immutable tuples? Do they duplicate in memory?',
      status: 'Open',
      timestamp: '2026-06-13T10:15:00Z',
      replies: [
        { sender: 'Rohan Verma', text: 'I heard that python reuses small lists or tuples. Is that true?', timestamp: '2026-06-13T10:15:00Z' }
      ]
    }
  ];

  const initialNotifications = [
    { id: 'n1', text: 'Welcome to your student profile! Check your assignments.', timestamp: 'Just now' }
  ];

  // --- STATE DECLARATIONS ---
  const [currentUser, setCurrentUser] = useState(() => getLocalState('pc_current_user', null));
  const [users, setUsers] = useState(() => getLocalState('pc_users', initialUsers));
  const [courses, setCourses] = useState(() => getLocalState('pc_courses', initialCourses));
  const [liveClasses, setLiveClasses] = useState(() => getLocalState('pc_live_classes', initialLiveClasses));
  const [quizzes, setQuizzes] = useState(() => getLocalState('pc_quizzes', initialQuizzes));
  const [attendance, setAttendance] = useState(() => getLocalState('pc_attendance', initialAttendance));
  const [fees, setFees] = useState(() => getLocalState('pc_fees', initialFees));
  const [announcements, setAnnouncements] = useState(() => getLocalState('pc_announcements', initialAnnouncements));
  const [doubts, setDoubts] = useState(() => getLocalState('pc_doubts', initialDoubts));
  const [notifications, setNotifications] = useState(() => getLocalState('pc_notifications', initialNotifications));

  // --- PERSIST TO LOCAL STORAGE ---
  useEffect(() => {
    localStorage.setItem('pc_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('pc_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('pc_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('pc_live_classes', JSON.stringify(liveClasses));
  }, [liveClasses]);

  useEffect(() => {
    localStorage.setItem('pc_quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem('pc_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('pc_fees', JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    localStorage.setItem('pc_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('pc_doubts', JSON.stringify(doubts));
  }, [doubts]);

  useEffect(() => {
    localStorage.setItem('pc_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // --- AUTH ACTIONS ---
  const login = (email, password) => {
    const matched = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (matched) {
      setCurrentUser(matched);
      addNotification(`Logged in as ${matched.name} (${matched.role})`);
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const logout = () => {
    addNotification('Logged out successfully');
    setCurrentUser(null);
  };

  const signup = (name, email, password, role, className = '', batch = '') => {
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = {
      id: 'u' + (users.length + 1),
      name,
      email,
      password,
      role,
      class: className || 'Class 12',
      batch: batch || 'General Batch',
      points: role === 'student' ? 50 : 0 // base points
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);

    // If new student, seed their fee record
    if (role === 'student') {
      const newFee = {
        studentId: newUser.id,
        studentName: name,
        total: 20000,
        paid: 0,
        due: 20000,
        transactions: []
      };
      setFees(prev => [...prev, newFee]);
    }

    setCurrentUser(newUser);
    addNotification(`Account created! Welcome ${name}`);
    return { success: true };
  };

  const switchRole = (role) => {
    // Helper to quick switch profiles for debugging
    const matched = users.find(u => u.role === role);
    if (matched) {
      setCurrentUser(matched);
      addNotification(`Switched role to: ${matched.role.toUpperCase()}`);
    }
  };

  // --- COURSE & CONTENT ACTIONS ---
  const addCourse = (title, subject, description, duration) => {
    const newCourse = {
      id: 'c' + (courses.length + 1),
      title,
      subject,
      teacher: currentUser ? currentUser.name : 'Krishna Kumar',
      description,
      thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
      duration: duration || '6 weeks',
      lectures: [],
      notes: [],
      assignments: []
    };
    setCourses([...courses, newCourse]);
    addNotification(`New Course Added: "${title}"`);
  };

  const addLecture = (courseId, title, duration, videoUrl) => {
    // Normalise video embeds
    let embeds = videoUrl;
    if (videoUrl.includes('youtube.com/watch?v=')) {
      const vid = videoUrl.split('v=')[1]?.split('&')[0];
      embeds = `https://www.youtube.com/embed/${vid}`;
    }
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          lectures: [...c.lectures, { id: 'l' + (Date.now()), title, duration, videoUrl: embeds }]
        };
      }
      return c;
    }));
    addNotification(`Lecture "${title}" added to course.`);
  };

  const addNote = (courseId, title, size, fileUrl) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          notes: [...c.notes, { id: 'n' + (Date.now()), title, size: size || '1.0 MB', fileUrl: fileUrl || 'document.pdf' }]
        };
      }
      return c;
    }));
    addNotification(`Notes "${title}" uploaded.`);
  };

  const addAssignment = (courseId, title, description, dueDate, maxMarks) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          assignments: [...c.assignments, {
            id: 'a' + (Date.now()),
            title,
            description,
            dueDate,
            maxMarks: parseInt(maxMarks) || 100,
            submissions: []
          }]
        };
      }
      return c;
    }));
    addNotification(`Assignment "${title}" published.`);
  };

  const submitAssignment = (courseId, assignmentId, studentId, studentName, fileName) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          assignments: c.assignments.map(a => {
            if (a.id === assignmentId) {
              const submissionIndex = a.submissions.findIndex(s => s.studentId === studentId);
              const newSub = {
                studentId,
                studentName,
                fileName,
                status: 'Submitted',
                grade: null,
                submittedAt: new Date().toISOString().split('T')[0]
              };
              let updatedSubs = [...a.submissions];
              if (submissionIndex >= 0) {
                updatedSubs[submissionIndex] = newSub;
              } else {
                updatedSubs.push(newSub);
              }
              return { ...a, submissions: updatedSubs };
            }
            return a;
          })
        };
      }
      return c;
    }));
    addNotification(`Assignment file "${fileName}" submitted successfully.`);
  };

  const gradeAssignment = (courseId, assignmentId, studentId, grade) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          assignments: c.assignments.map(a => {
            if (a.id === assignmentId) {
              return {
                ...a,
                submissions: a.submissions.map(s => {
                  if (s.studentId === studentId) {
                    return { ...s, grade: parseInt(grade), status: 'Graded' };
                  }
                  return s;
                })
              };
            }
            return a;
          })
        };
      }
      return c;
    }));

    // Award Leaderboard points for graded assignment
    setUsers(prev => prev.map(u => {
      if (u.id === studentId) {
        return { ...u, points: (u.points || 0) + Math.min(parseInt(grade), 50) };
      }
      return u;
    }));

    addNotification(`Assignment graded! Points awarded to student.`);
  };

  // --- LIVE CLASS ACTIONS ---
  const scheduleLiveClass = (title, subject, time, date) => {
    const newClass = {
      id: 'lv' + (Date.now()),
      title,
      subject,
      teacher: currentUser ? currentUser.name : 'Prof. Krishna Kumar',
      date,
      time,
      status: 'upcoming'
    };
    setLiveClasses([...liveClasses, newClass]);
    addNotification(`Live Class Scheduled: ${title} at ${time}`);
  };

  const startLiveClass = (id) => {
    setLiveClasses(liveClasses.map(c => c.id === id ? { ...c, status: 'live' } : c));
    addNotification(`Live Class stream started!`);
  };

  const endLiveClass = (id) => {
    setLiveClasses(liveClasses.map(c => c.id === id ? { ...c, status: 'ended' } : c));
    addNotification(`Live Class stream ended.`);
  };

  const deleteLiveClass = (id) => {
    setLiveClasses(liveClasses.filter(c => c.id !== id));
    addNotification(`Scheduled live class deleted.`);
  };

  // --- QUIZ ACTIONS ---
  const addQuiz = (title, subject, duration, questions) => {
    const newQuiz = {
      id: 'q' + (Date.now()),
      title,
      subject,
      duration: parseInt(duration) || 10,
      questions,
      submissions: []
    };
    setQuizzes([...quizzes, newQuiz]);
    addNotification(`New Quiz: "${title}" created successfully.`);
  };

  const submitQuizResult = (quizId, studentId, studentName, score, total) => {
    setQuizzes(quizzes.map(q => {
      if (q.id === quizId) {
        return {
          ...q,
          submissions: [...q.submissions, { studentId, studentName, score, total, date: new Date().toISOString().split('T')[0] }]
        };
      }
      return q;
    }));

    // Reward points on leaderboard
    const quizPointsAward = Math.round((score / total) * 100);
    setUsers(prev => prev.map(u => {
      if (u.id === studentId) {
        return { ...u, points: (u.points || 0) + quizPointsAward };
      }
      return u;
    }));

    addNotification(`Quiz submitted! Scored ${score}/${total}. +${quizPointsAward} Points.`);
  };

  // --- ATTENDANCE ACTIONS ---
  const markAttendance = (date, attendanceRecords) => {
    // attendanceRecords is map: { studentId: 'Present' | 'Absent' | 'Late' }
    const filteredAttendance = attendance.filter(a => a.date !== date);
    const newRecords = Object.keys(attendanceRecords).map(sId => ({
      studentId: sId,
      date,
      status: attendanceRecords[sId]
    }));
    setAttendance([...filteredAttendance, ...newRecords]);
    addNotification(`Attendance marked for ${date}.`);
  };

  // --- FEE ACTIONS ---
  const payFee = (studentId, amount, method) => {
    const amountVal = parseFloat(amount);
    setFees(fees.map(f => {
      if (f.studentId === studentId) {
        const updatedPaid = f.paid + amountVal;
        const updatedDue = Math.max(0, f.total - updatedPaid);
        const newTx = {
          id: 't' + Date.now(),
          date: new Date().toISOString().split('T')[0],
          amount: amountVal,
          method,
          status: 'Approved'
        };
        return {
          ...f,
          paid: updatedPaid,
          due: updatedDue,
          transactions: [...f.transactions, newTx]
        };
      }
      return f;
    }));
    addNotification(`Fee payment of ₹${amountVal} successful.`);
  };

  const updateFee = (studentId, total, paid, due) => {
    setFees(fees.map(f => {
      if (f.studentId === studentId) {
        return {
          ...f,
          total: parseFloat(total),
          paid: parseFloat(paid),
          due: parseFloat(due)
        };
      }
      return f;
    }));
    addNotification(`Fee details updated for student.`);
  };

  // --- ANNOUNCEMENT ACTIONS ---
  const addAnnouncement = (title, content, targetRole) => {
    const newAnnouncement = {
      id: 'an' + Date.now(),
      title,
      content,
      date: new Date().toISOString().split('T')[0],
      sender: currentUser ? currentUser.name : 'System Admin',
      targetRole: targetRole || 'all'
    };
    setAnnouncements([newAnnouncement, ...announcements]);
    addNotification(`Announcement Broadcast: ${title}`);
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  // --- DOUBT ACTIONS ---
  const askDoubt = (studentId, studentName, query) => {
    const newDoubt = {
      id: 'd' + Date.now(),
      studentId,
      studentName,
      query,
      status: 'Open',
      timestamp: new Date().toISOString(),
      replies: [
        { sender: studentName, text: query, timestamp: new Date().toISOString() }
      ]
    };
    setDoubts([newDoubt, ...doubts]);
    addNotification(`Doubt query submitted.`);
  };

  const replyDoubt = (doubtId, senderName, text) => {
    setDoubts(doubts.map(d => {
      if (d.id === doubtId) {
        // Teachers / Admins replying will mark status Resolved, else keep Open or Update
        const isStaff = currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin');
        return {
          ...d,
          status: isStaff ? 'Resolved' : 'Open',
          replies: [...d.replies, { sender: senderName, text, timestamp: new Date().toISOString() }]
        };
      }
      return d;
    }));
    addNotification(`Reply added to doubt thread.`);
  };

  // --- NOTIFICATION ACTIONS ---
  const addNotification = (text) => {
    const newNotif = {
      id: 'notif' + Date.now(),
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 19)]); // Keep latest 20
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      courses,
      liveClasses,
      quizzes,
      attendance,
      fees,
      announcements,
      doubts,
      notifications,
      login,
      logout,
      signup,
      switchRole,
      addCourse,
      addLecture,
      addNote,
      addAssignment,
      submitAssignment,
      gradeAssignment,
      scheduleLiveClass,
      startLiveClass,
      endLiveClass,
      deleteLiveClass,
      addQuiz,
      submitQuizResult,
      markAttendance,
      payFee,
      updateFee,
      addAnnouncement,
      deleteAnnouncement,
      askDoubt,
      replyDoubt,
      addNotification,
      clearNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
};
