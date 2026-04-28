import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import DataTable from "../ui/DataTable";
import StatusBadge from "../ui/StatusBadge";
import ActionModal from "../ui/ActionModal";
import { useERP } from "../../context/ERPContext";
import { Avatar, Box, Typography, Button, TextField, MenuItem } from "@mui/material";

const AdminUsers = () => {
  const { users, updateUserStatus } = useERP();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  
  const [formRole, setFormRole] = useState("Student");
  const [formStatus, setFormStatus] = useState("Active");

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setFormRole(user.role);
    setFormStatus(user.status);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedUser) {
      updateUserStatus(selectedUser.id, formRole, formStatus);
    }
    setModalOpen(false);
  };

  const columns = [
    { 
      header: "User", 
      field: "name",
      render: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ width: 32, height: 32, fontSize: 13, backgroundColor: '#3B82F6' }}>
            {row.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>{row.name}</Typography>
            <Typography variant="caption" sx={{ color: '#6B7280' }}>{row.email}</Typography>
          </Box>
        </Box>
      )
    },
    { header: "Role", field: "role" },
    { 
      header: "Status", 
      field: "status",
      render: (row) => <StatusBadge status={row.status} />
    },
    { header: "Last Login", field: "lastLogin" },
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
          Edit
        </Button>
      )
    }
  ];

  return (
    <MainLayout>
      <PageHeader 
        title="User Management" 
        subtitle="Manage user accounts, roles, and system access."
      />
      <SectionCard noPadding>
        <DataTable columns={columns} data={users} keyField="id" />
      </SectionCard>

      <ActionModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={`Edit User: ${selectedUser?.name}`}
        onSubmit={handleSave}
      >
        <TextField
          select
          label="Role"
          value={formRole}
          onChange={(e) => setFormRole(e.target.value)}
          fullWidth
          variant="outlined"
        >
          <MenuItem value="Student">Student</MenuItem>
          <MenuItem value="Teacher">Teacher</MenuItem>
          <MenuItem value="Admin">Admin</MenuItem>
          <MenuItem value="Administrator">Administrator</MenuItem>
        </TextField>

        <TextField
          select
          label="Account Status"
          value={formStatus}
          onChange={(e) => setFormStatus(e.target.value)}
          fullWidth
          variant="outlined"
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Suspended">Suspended</MenuItem>
        </TextField>
      </ActionModal>
    </MainLayout>
  );
};

export default AdminUsers;
