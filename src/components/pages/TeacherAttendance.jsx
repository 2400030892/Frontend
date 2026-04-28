import { useState, useMemo } from "react";
import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import ActionModal from "../ui/ActionModal";
import { useERP } from "../../context/ERPContext";
import { Box, Button, TextField, MenuItem, Typography, Avatar } from "@mui/material";

const TeacherAttendance = () => {
  const { classes, studentRecords, attendance, recordStudentAttendance } = useERP();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  const [formStatus, setFormStatus] = useState("Present");
  const [formReason, setFormReason] = useState("");

  // Retrieve students assigned to the teacher's classes
  const teacherClassIds = useMemo(() => classes.map(c => c.id), [classes]);
  const enrolledStudents = useMemo(() => {
    return studentRecords.filter(record => record.course && teacherClassIds.includes(record.course.id));
  }, [studentRecords, teacherClassIds]);

  const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const handleActionClick = (record) => {
    setSelectedRecord(record);
    setFormStatus("Present");
    setFormReason("");
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedRecord) {
      recordStudentAttendance(
        selectedRecord.student?.id, 
        selectedRecord.student?.username, 
        selectedRecord.course?.id, 
        formStatus, 
        formReason || "N/A"
      );
    }
    setModalOpen(false);
  };

  const columns = [
    { 
      header: "Student", 
      field: "student",
      render: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ width: 32, height: 32, fontSize: 13, backgroundColor: '#8B5CF6' }}>
            {row.student?.username?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{row.student?.username}</Typography>
            <Typography variant="caption" sx={{ color: '#6B7280' }}>ID: {row.student?.id}</Typography>
          </Box>
        </Box>
      )
    },
    { header: "Course ID", field: "course", render: (row) => row.course?.id },
    { header: "Course Name", field: "name", render: (row) => row.course?.name },
    {
      header: "Today's Record",
      field: "action",
      render: (row) => {
        // Check if an attendance record exists for this student + course + today
        const existingRecord = attendance.find(a => 
          a.student?.id === row.student?.id && 
          a.course?.id === row.course?.id && 
          a.date === todayStr
        );

        if (existingRecord) {
          return <StatusBadge status={existingRecord.type} />;
        }

        return (
          <Button 
            variant="outlined" 
            size="small" 
            onClick={() => handleActionClick(row)}
            sx={{ textTransform: "none", fontWeight: 600, borderRadius: 2 }}
          >
            Mark Today
          </Button>
        );
      }
    }
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Attendance Register" 
        subtitle="Record daily attendance marks for students enrolled in your courses."
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={enrolledStudents} keyField="id" />
      </SectionCard>

      <ActionModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={`Attendance: ${selectedRecord?.studentName}`}
        onSubmit={handleSave}
      >
        <Typography variant="body2" sx={{ color: '#6B7280', mb: 2 }}>
          Logging register for <strong>{selectedRecord?.course}</strong> on {new Date().toLocaleDateString()}
        </Typography>
        
        <TextField
          select
          label="Today's Status"
          value={formStatus}
          onChange={(e) => setFormStatus(e.target.value)}
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
        >
          <MenuItem value="Present">Present</MenuItem>
          <MenuItem value="Absent">Absent</MenuItem>
          <MenuItem value="Late">Late</MenuItem>
          <MenuItem value="Excused">Excused (Medical/Other)</MenuItem>
        </TextField>

        {(formStatus === "Absent" || formStatus === "Late" || formStatus === "Excused") && (
          <TextField
            label="Optional Reason / Note"
            value={formReason}
            onChange={(e) => setFormReason(e.target.value)}
            fullWidth
            variant="outlined"
          />
        )}
      </ActionModal>
    </MainLayout>
  );
};

export default TeacherAttendance;
