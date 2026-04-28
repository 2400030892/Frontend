import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './components/Register';
import { ERPProvider } from './context/ERPContext';

// Dashboard Views
import StudentDashboard from './components/dashboards/StudentDashboard';
import TeacherDashboard from './components/dashboards/TeacherDashboard';
import SystemAdminDashboard from './components/dashboards/SystemAdminDashboard';
import SchoolAdminDashboard from './components/dashboards/SchoolAdminDashboard';

// Student Pages
import StudentRecords from './components/pages/StudentRecords';
import StudentAttendance from './components/pages/StudentAttendance';
import StudentSchedule from './components/pages/StudentSchedule';

// Teacher Pages
import TeacherClasses from './components/pages/TeacherClasses';
import TeacherGrading from './components/pages/TeacherGrading';
import TeacherAttendance from './components/pages/TeacherAttendance';

// Admin Pages
import AdminUsers from './components/pages/AdminUsers';
import AdminSettings from './components/pages/AdminSettings';

// Administrator Pages
import SchoolAdminReports from './components/pages/SchoolAdminReports';
import SchoolAdminResources from './components/pages/SchoolAdminResources';
import SchoolAdminClasses from './components/pages/SchoolAdminClasses';

function App() {
  return (
    <ERPProvider>
      <Router>
        <div style={{ minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
          <Routes>
            <Route path="/" element={<Register />} />
            
            {/* Student Routes */}
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/student/records" element={<StudentRecords />} />
            <Route path="/student/attendance" element={<StudentAttendance />} />
            <Route path="/student/schedule" element={<StudentSchedule />} />
            
            {/* Teacher Routes */}
            <Route path="/teacher" element={<TeacherDashboard />} />
            <Route path="/teacher/classes" element={<TeacherClasses />} />
            <Route path="/teacher/grading" element={<TeacherGrading />} />
            <Route path="/teacher/attendance" element={<TeacherAttendance />} />
            
            {/* System Admin Routes */}
            <Route path="/admin" element={<SystemAdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            
            {/* School Administrator Routes */}
            <Route path="/administrator" element={<SchoolAdminDashboard />} />
            <Route path="/administrator/classes" element={<SchoolAdminClasses />} />
            <Route path="/administrator/reports" element={<SchoolAdminReports />} />
            <Route path="/administrator/resources" element={<SchoolAdminResources />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </ERPProvider>
  );
}

export default App;