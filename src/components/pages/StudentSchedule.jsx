import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import { useERP } from "../../context/ERPContext";

const StudentSchedule = () => {
  const { schedule: studentWeeklySchedule } = useERP();

  const columns = [
    { header: "Day", field: "day" },
    { header: "Time", field: "time" },
    { header: "Course", field: "course" },
    { 
      header: "Type", 
      field: "type",
      render: (row) => <StatusBadge status={row.type} variant={row.type === 'Lab' ? 'default' : 'dot'} />
    },
    { header: "Room", field: "room" },
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Class Schedule" 
        subtitle="Your scheduled lectures, labs, and seminars for the current term."
      />
      <DataTable columns={columns} data={studentWeeklySchedule} keyField="time" />
    </MainLayout>
  );
};

export default StudentSchedule;
