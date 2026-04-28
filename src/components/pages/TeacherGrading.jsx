import { useState, useMemo } from "react";
import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import ActionModal from "../ui/ActionModal";
import { useERP } from "../../context/ERPContext";
import { Box, Button, TextField, MenuItem, Typography, Avatar } from "@mui/material";

const TeacherGrading = () => {
  const { classes, studentRecords, updateStudentClassGrade } = useERP();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  const [formGrade, setFormGrade] = useState("Pending");

  // Filter global student records to only show ones mapped to classes this teacher teaches
  const teacherClassIds = useMemo(() => classes.map(c => c.id), [classes]);
  const enrolledStudents = useMemo(() => {
    return studentRecords.filter(record => record.course && teacherClassIds.includes(record.course.id));
  }, [studentRecords, teacherClassIds]);

  const handleEditClick = (record) => {
    setSelectedRecord(record);
    setFormGrade(record.grade);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedRecord) {
      updateStudentClassGrade(selectedRecord.id, formGrade);
    }
    setModalOpen(false);
  };

  const columns = [
    { 
      header: "Student", 
      field: "student",
      render: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ width: 32, height: 32, fontSize: 13, backgroundColor: '#10B981' }}>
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
      header: "Grade Status", 
      field: "grade",
      render: (row) => <StatusBadge status={row.grade} />
    },
    {
      header: "Action",
      field: "action",
      render: (row) => (
        <Button 
          variant="contained" 
          size="small" 
          disableElevation
          onClick={() => handleEditClick(row)}
          sx={{ textTransform: "none", fontWeight: 600, borderRadius: 2 }}
        >
          Evaluate Grade
        </Button>
      )
    }
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Student Grading Roster" 
        subtitle="Evaluate and assign discrete marks for individual students actively enrolled in your classes."
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={enrolledStudents} keyField="id" />
      </SectionCard>

      <ActionModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={`Grade Student: ${selectedRecord?.student?.username}`}
        onSubmit={handleSave}
      >
        <Typography variant="body2" sx={{ color: '#6B7280', mb: 1 }}>
          Course: <strong>{selectedRecord?.course?.id} - {selectedRecord?.course?.name}</strong>
        </Typography>
        
        <TextField
          select
          label="Assigned Grade"
          value={formGrade}
          onChange={(e) => setFormGrade(e.target.value)}
          fullWidth
          variant="outlined"
        >
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="A">A</MenuItem>
          <MenuItem value="A-">A-</MenuItem>
          <MenuItem value="B+">B+</MenuItem>
          <MenuItem value="B">B</MenuItem>
          <MenuItem value="B-">B-</MenuItem>
          <MenuItem value="C+">C+</MenuItem>
          <MenuItem value="C">C</MenuItem>
          <MenuItem value="F">F</MenuItem>
        </TextField>
      </ActionModal>
    </MainLayout>
  );
};

export default TeacherGrading;
