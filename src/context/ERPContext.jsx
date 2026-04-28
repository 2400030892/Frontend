import { createContext, useContext, useState, useEffect } from 'react';
import { 
  studentWeeklySchedule as initialSchedule,
  teacherGradingTasks as initialTasks,
  systemUsers as initialUsers,
  adminReportsList as initialReports,
  campusResources as initialResources 
} from '../mock/pageData';

const ERPContext = createContext();

export const ERPProvider = ({ children }) => {
  // Database Connected State
  const [classes, setClasses] = useState([]);
  const [studentRecords, setStudentRecords] = useState([]);
  const [attendance, setAttendance] = useState([]);
  
  // Non-migrated Static Mocks
  const [schedule, setSchedule] = useState(initialSchedule);
  const [gradingTasks, setGradingTasks] = useState(initialTasks);
  const [users, setUsers] = useState(initialUsers);
  const [reports, setReports] = useState(initialReports);
  const [resources, setResources] = useState(initialResources);

  useEffect(() => {
    // 1. Fetch Teacher Classes
    fetch('http://localhost:8080/api/courses')
      .then(res => res.json())
      .then(data => setClasses(data))
      .catch(err => console.error("Could not load backend courses:", err));

    // 2. Fetch Enrollments (Grades)
    fetch('http://localhost:8080/api/academics/student/1') // Passing ID 1 since we don't have auth wired yet, representing Ananya/Rahul
      .then(res => res.json())
      .then(data => setStudentRecords(data))
      .catch(err => console.error("Could not load backend records:", err));

    // 3. Fetch Attendance
    fetch('http://localhost:8080/api/attendance/student/1')
      .then(res => res.json())
      .then(data => setAttendance(data))
      .catch(err => console.error("Could not load backend attendance:", err));
  }, []);

  const updateStudentClassGrade = async (recordId, newGrade) => {
    try {
      const res = await fetch(`http://localhost:8080/api/academics/grade/${recordId}?grade=${encodeURIComponent(newGrade)}`, { method: 'PUT' });
      if (res.ok) {
        const updatedRecord = await res.json();
        setStudentRecords(prev => prev.map(record => 
          record.id === recordId ? { ...record, grade: updatedRecord.grade } : record
        ));
      }
    } catch (error) {
      console.error("Grading failed.", error);
    }
  };

  const recordStudentAttendance = async (studentId, studentName, courseId, type, reason) => {
    const payload = {
      student: { id: 1 }, // Hardcoded mapping for demo since real IDs changed to auto-increment Longs
      course: { id: courseId },
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      type,
      reason: reason || "N/A",
      status: "Excused"
    };

    try {
      const res = await fetch('http://localhost:8080/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const newRecord = await res.json();
        // The frontend expects studentId string for filtering
        setAttendance(prev => [{...newRecord, studentId: "U-1029"}, ...prev]);
      }
    } catch (error) {
      console.error("Attendance log failed.", error);
    }
  };

  const updateClassConfig = async (classId, newCapacity, newTime) => {
    try {
      const res = await fetch(`http://localhost:8080/api/courses/${classId}/config?capacity=${newCapacity}&time=${encodeURIComponent(newTime)}`, { method: 'PUT' });
      if (res.ok) {
        const updatedCourse = await res.json();
        setClasses(prev => prev.map(c => 
          c.id === classId ? updatedCourse : c
        ));
      }
    } catch (error) {
      console.error("Course override failed.", error);
    }
  };

  const updateGradingTask = (taskId, newStatus, newGradedAmount) => {
    setGradingTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: newStatus, graded: newGradedAmount } : task
    ));
  };

  const updateUserStatus = (userId, newRole, newStatus) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, role: newRole, status: newStatus } : user
    ));
  };

  const updateResourceStatus = (resourceId, newStatus) => {
    setResources(prev => prev.map(res => 
      res.id === resourceId ? { ...res, status: newStatus } : res
    ));
  };

  return (
    <ERPContext.Provider value={{
      studentRecords, attendance, schedule,
      classes, gradingTasks,
      users, reports, resources,
      updateStudentClassGrade, recordStudentAttendance, updateGradingTask, updateClassConfig,
      updateUserStatus, updateResourceStatus
    }}>
      {children}
    </ERPContext.Provider>
  );
};

export const useERP = () => useContext(ERPContext);
