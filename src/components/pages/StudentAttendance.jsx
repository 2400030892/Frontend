import { useMemo } from "react";
import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import StatCard from "../ui/StatCard";
import { useERP } from "../../context/ERPContext";
import { Box } from "@mui/material";

const StudentAttendance = () => {
  const { attendance } = useERP();

  // MOCK: Current logged in student ID
  const currentUserAttendance = useMemo(() => {
    return attendance.filter(r => r.studentId === "U-1029");
  }, [attendance]);

  // Dynamically calculate attendance stats based on real array
  const stats = useMemo(() => {
    const present = currentUserAttendance.filter(r => r.type === "Present").length;
    const absent = currentUserAttendance.filter(r => r.type === "Absent" || r.type === "Excused").length;
    const late = currentUserAttendance.filter(r => r.type === "Late").length;
    const total = present + absent + late;
    
    // For MOCK demo, because we don't have hundreds of records, we simulate a baseline overall percentage 
    // calculated directly from the mock array.
    const overall = total === 0 ? 100 : Math.round((present / total) * 100);

    return { overall, present, absent, late };
  }, [currentUserAttendance]);

  const columns = [
    { header: "Date", field: "date" },
    { header: "Course ID", field: "courseId" },
    { 
      header: "Type", 
      field: "type",
      render: (row) => <StatusBadge status={row.type} />
    },
    { header: "Reason", field: "reason", render: (row) => row.reason || "-" },
    { 
      header: "Status", 
      field: "status",
      render: (row) => (
        <span style={{ color: row.status === "Excused" ? "#10B981" : "#EF4444", fontWeight: 500 }}>
          {row.status}
        </span>
      )
    },
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Attendance Tracking" 
        subtitle="Monitor your class attendance and view your absence or tardiness records."
      />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" }, gap: 3, mb: 4 }}>
        <StatCard label="Overall %" value={`${stats.overall}%`} />
        <StatCard label="Present" value={stats.present} />
        <StatCard label="Absent" value={stats.absent} />
        <StatCard label="Late" value={stats.late} />
      </Box>

      <SectionCard title="Attendance History" noPadding>
        <DataTable columns={columns} data={currentUserAttendance} keyField="id" />
      </SectionCard>
    </MainLayout>
  );
};

export default StudentAttendance;
