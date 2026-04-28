import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import { useERP } from "../../context/ERPContext";

const StudentRecords = () => {
  const { studentRecords } = useERP();
  
  // MOCK: Current logged in student ID
  const currentUserRecords = studentRecords.filter(r => r.studentId === "U-1029");

  const columns = [
    { header: "Term", field: "term" },
    { header: "Year", field: "year" },
    { header: "Course Code", field: "course" },
    { header: "Course Name", field: "name" },
    { header: "Credits", field: "credits" },
    { 
      header: "Grade", 
      field: "grade",
      render: (row) => <StatusBadge status={row.grade} />
    },
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Academic Records" 
        subtitle="View your course history and grades across all completed and current terms."
      />
      <DataTable columns={columns} data={currentUserRecords} keyField="course" />
    </MainLayout>
  );
};

export default StudentRecords;
