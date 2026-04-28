import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import ActionModal from "../ui/ActionModal";
import { useERP } from "../../context/ERPContext";
import { Button, TextField, MenuItem } from "@mui/material";

const SchoolAdminResources = () => {
  const { resources, updateResourceStatus } = useERP();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [formStatus, setFormStatus] = useState("Available");

  const handleEditClick = (res) => {
    setSelectedResource(res);
    setFormStatus(res.status);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedResource) {
      updateResourceStatus(selectedResource.id, formStatus);
    }
    setModalOpen(false);
  };

  const columns = [
    { header: "Resource ID", field: "id" },
    { header: "Name", field: "name" },
    { header: "Type", field: "type" },
    { header: "Capacity", field: "capacity", render: (row) => row.capacity || "N/A" },
    { 
      header: "Status", 
      field: "status",
      render: (row) => <StatusBadge status={row.status} />
    },
    { header: "Next Booking", field: "nextBooking" },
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
          Manage
        </Button>
      )
    }
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="Resource Management" 
        subtitle="Oversee structural and technical campus assets efficiently."
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={resources} keyField="id" />
      </SectionCard>

      <ActionModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={`Manage Resource: ${selectedResource?.name}`}
        onSubmit={handleSave}
      >
        <TextField
          select
          label="Maintenance Status"
          value={formStatus}
          onChange={(e) => setFormStatus(e.target.value)}
          fullWidth
          variant="outlined"
        >
          <MenuItem value="Available">Available</MenuItem>
          <MenuItem value="Busy">Busy</MenuItem>
          <MenuItem value="Maintenance">Maintenance</MenuItem>
        </TextField>
      </ActionModal>
    </MainLayout>
  );
};

export default SchoolAdminResources;
