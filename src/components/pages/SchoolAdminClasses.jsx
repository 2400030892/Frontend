import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import DataTable from "../ui/DataTable";
import ActionModal from "../ui/ActionModal";
import { useERP } from "../../context/ERPContext";
import { Button, TextField } from "@mui/material";

const SchoolAdminClasses = () => {
  const { classes, updateClassConfig } = useERP();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  
  const [formCapacity, setFormCapacity] = useState("");
  const [formTime, setFormTime] = useState("");

  const handleEditClick = (cls) => {
    setSelectedClass(cls);
    setFormCapacity(cls.capacity);
    setFormTime(cls.time);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedClass) {
      updateClassConfig(selectedClass.id, parseInt(formCapacity, 10), formTime);
    }
    setModalOpen(false);
  };

  const columns = [
    { header: "Course ID", field: "id" },
    { header: "Name", field: "name" },
    { header: "Section", field: "section" },
    { header: "Time", field: "time" },
    { header: "Room", field: "room" },
    { 
      header: "Enrollment Limits", 
      field: "enrolled",
      render: (row) => `${row.enrolled} / ${row.capacity}`
    },
    {
      header: "Action",
      field: "action",
      render: (row) => (
        <Button 
          variant="outlined" 
          size="small" 
          onClick={() => handleEditClick(row)}
          sx={{ textTransform: "none", fontWeight: 600, borderRadius: 2 }}
        >
          Configure
        </Button>
      )
    }
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Class Configuration" 
        subtitle="Administrator overrides for class capacities, limits, and institutional scheduling."
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={classes} keyField="id" />
      </SectionCard>

      <ActionModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={`Configure Class: ${selectedClass?.name} (${selectedClass?.section})`}
        onSubmit={handleSave}
      >
        <TextField 
          label="Maximum Capacity Limit" 
          type="number"
          fullWidth
          variant="outlined"
          value={formCapacity}
          onChange={(e) => setFormCapacity(e.target.value)}
          inputProps={{ min: selectedClass?.enrolled || 1 }}
        />
        
        <TextField 
          label="Class Timings" 
          type="text"
          fullWidth
          variant="outlined"
          value={formTime}
          onChange={(e) => setFormTime(e.target.value)}
        />
      </ActionModal>
    </MainLayout>
  );
};

export default SchoolAdminClasses;
