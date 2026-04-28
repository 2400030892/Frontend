import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import DataTable from "../ui/DataTable";
import SectionCard from "../ui/SectionCard";
import { useERP } from "../../context/ERPContext";

const TeacherClasses = () => {
  const { classes } = useERP();

  const columns = [
    { header: "Course ID", field: "id" },
    { header: "Name", field: "name" },
    { header: "Section", field: "section" },
    { header: "Time", field: "time" },
    { header: "Room", field: "room" },
    { 
      header: "Enrollment", 
      field: "enrolled",
      render: (row) => `${row.enrolled} / ${row.capacity}`
    }
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="My Classes" 
        subtitle="View the sections and cohorts you are assigned to teach this term. Re-assignment or capacity changes must be authorized by an Administrator."
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={classes} keyField="id" />
      </SectionCard>
    </MainLayout>
  );
};

export default TeacherClasses;
