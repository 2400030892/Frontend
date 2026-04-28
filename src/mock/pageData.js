// Comprehensive mock data for all new ERP pages

export const studentRecords = [
  { id: "REC-01", studentId: "U-1029", studentName: "Ananya Sharma", term: "Term I", year: "2024-25", course: "MTH-101", name: "Calculus I", grade: "A", credits: 4 },
  { id: "REC-02", studentId: "U-1029", studentName: "Ananya Sharma", term: "Term I", year: "2024-25", course: "PHY-111", name: "Mechanics", grade: "B+", credits: 4 },
  { id: "REC-03", studentId: "U-1029", studentName: "Ananya Sharma", term: "Term II", year: "2024-25", course: "MTH-102", name: "Calculus II", grade: "A-", credits: 4 },
  { id: "REC-04", studentId: "U-1029", studentName: "Ananya Sharma", term: "Term II", year: "2024-25", course: "CSE-101", name: "Intro to Programming", grade: "A", credits: 3 },
  { id: "REC-05", studentId: "U-1029", studentName: "Ananya Sharma", term: "Term I", year: "2025-26", course: "MTH-204", name: "Applied Mathematics", grade: "A", credits: 3 },
  { id: "REC-06", studentId: "U-1029", studentName: "Ananya Sharma", term: "Term I", year: "2025-26", course: "CSE-231", name: "Data Structures", grade: "Pending", credits: 4 },
  { id: "REC-07", studentId: "U-1392", studentName: "Rahul Deshmukh", term: "Term I", year: "2025-26", course: "CSE-231", name: "Data Structures", grade: "Pending", credits: 4 },
  { id: "REC-08", studentId: "U-1392", studentName: "Rahul Deshmukh", term: "Term I", year: "2025-26", course: "CSE-312", name: "Database Systems", grade: "Pending", credits: 4 },
];

export const attendanceRecordsList = [
  { id: "ATT-01", studentId: "U-1029", studentName: "Ananya Sharma", courseId: "CSE-231", date: "Oct 12, 2025", type: "Absent", reason: "Medical leave", status: "Excused" },
  { id: "ATT-02", studentId: "U-1029", studentName: "Ananya Sharma", courseId: "MTH-204", date: "Nov 03, 2025", type: "Late", reason: "Transport delay", status: "Unexcused" },
  { id: "ATT-03", studentId: "U-1029", studentName: "Ananya Sharma", courseId: "CSE-231", date: "Jan 18, 2026", type: "Absent", reason: "Family event", status: "Excused" },
  // Adding fake 'Present' data isn't necessary in DB terms usually (you just assume present), 
  // but for the mock we'll explicitly add them if a teacher marks them today.
];

export const studentWeeklySchedule = [
  { day: "Monday", time: "09:00 AM - 10:30 AM", course: "Data Structures", type: "Lecture", room: "LT-4" },
  { day: "Monday", time: "11:00 AM - 01:00 PM", course: "Engineering Physics", type: "Lab", room: "Lab 2" },
  { day: "Tuesday", time: "09:00 AM - 10:30 AM", course: "Applied Mathematics", type: "Lecture", room: "LT-2" },
  { day: "Wednesday", time: "02:00 PM - 03:30 PM", course: "Academic Communication", type: "Seminar", room: "Room 105" },
  { day: "Thursday", time: "09:00 AM - 10:30 AM", course: "Data Structures", type: "Lecture", room: "LT-4" },
  { day: "Friday", time: "11:00 AM - 01:00 PM", course: "Data Structures", type: "Lab", room: "Lab 8" },
];

export const teacherClassesList = [
  { id: "CSE-231", name: "Data Structures", section: "Section A", capacity: 50, enrolled: 48, room: "LT-4", time: "Mon/Thu 09:00 AM" },
  { id: "CSE-312", name: "Database Systems", section: "Section B", capacity: 45, enrolled: 42, room: "LT-1", time: "Tue/Fri 11:30 AM" },
  { id: "CSE-408", name: "Software Engineering", section: "Section C", capacity: 40, enrolled: 36, room: "Room 118", time: "Wed 02:00 PM" },
];

export const teacherGradingTasks = [
  { id: "G-101", title: "Assignment 3: Trees and Graphs", course: "Data Structures", cohort: "Section A", dueDate: "Today", status: "Pending", submissions: 48, graded: 36 },
  { id: "G-102", title: "Midterm Exam", course: "Database Systems", cohort: "Section B", dueDate: "2 days ago", status: "In Progress", submissions: 42, graded: 20 },
  { id: "G-103", title: "Sprint Review Notes", course: "Software Engineering", cohort: "Section C", dueDate: "In 4 days", status: "Available", submissions: 36, graded: 0 },
];

export const systemUsers = [
  { id: "U-1029", name: "Ananya Sharma", role: "Student", email: "ananya.s@student.edu", status: "Active", lastLogin: "2 hours ago" },
  { id: "U-1392", name: "Rahul Deshmukh", role: "Student", email: "rahul.d@student.edu", status: "Active", lastLogin: "5 hours ago" },
  { id: "U-8321", name: "Dr. Meera Iyer", role: "Teacher", email: "m.iyer@faculty.edu", status: "Active", lastLogin: "1 day ago" },
  { id: "U-8199", name: "Prof. S. Gupta", role: "Teacher", email: "s.gupta@faculty.edu", status: "Pending", lastLogin: "Never" },
  { id: "U-9011", name: "Priya Varma", role: "Admin", email: "p.varma@admin.edu", status: "Active", lastLogin: "Just now" },
];

export const adminReportsList = [
  { id: "REP-01", title: "Term I Financial Summary", type: "Financial", date: "Apr 25, 2026", generatedBy: "System", status: "Available" },
  { id: "REP-02", title: "Student Retention Q2", type: "Academic", date: "Apr 20, 2026", generatedBy: "Priya Varma", status: "Available" },
  { id: "REP-03", title: "Faculty Workload Analysis", type: "HR", date: "Apr 15, 2026", generatedBy: "System", status: "Pending" },
  { id: "REP-04", title: "Campus Energy Usage", type: "Operations", date: "Apr 01, 2026", generatedBy: "John Doe", status: "Available" },
];

export const campusResources = [
  { id: "RES-101", name: "Main Auditorium", type: "Facility", capacity: 500, status: "Available", nextBooking: "May 10, 2026" },
  { id: "RES-102", name: "Lab Complex 4", type: "Lab", capacity: 60, status: "Maintenance", nextBooking: "Unavailable" },
  { id: "RES-103", name: "Library Study Room A", type: "Space", capacity: 8, status: "Busy", nextBooking: "Today, 4:00 PM" },
  { id: "RES-104", name: "Projector Set C", type: "Equipment", capacity: null, status: "Available", nextBooking: "None" },
];
