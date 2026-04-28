import { Box, Typography, List, ListItem, ListItemButton, ListItemText, ListItemIcon } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ScheduleIcon from "@mui/icons-material/Schedule";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import GroupIcon from "@mui/icons-material/Group";
import SettingsIcon from "@mui/icons-material/Settings";
import AssessmentIcon from "@mui/icons-material/Assessment";
import DomainIcon from "@mui/icons-material/Domain";

const Sidebar = () => {
  const location = useLocation();
  const path = location.pathname;

  let navItems = [];

  if (path.startsWith("/student")) {
    navItems = [
      { label: "Dashboard", path: "/student", icon: <DashboardIcon /> },
      { label: "Academic Records", path: "/student/records", icon: <SchoolIcon /> },
      { label: "Attendance", path: "/student/attendance", icon: <EventNoteIcon /> },
      { label: "Class Schedule", path: "/student/schedule", icon: <ScheduleIcon /> },
    ];
  } else if (path.startsWith("/teacher")) {
    navItems = [
      { label: "Dashboard", path: "/teacher", icon: <DashboardIcon /> },
      { label: "My Classes", path: "/teacher/classes", icon: <SchoolIcon /> },
      { label: "Attendance", path: "/teacher/attendance", icon: <EventNoteIcon /> },
      { label: "Grading", path: "/teacher/grading", icon: <AssignmentTurnedInIcon /> },
    ];
  } else if (path.startsWith("/admin") && !path.startsWith("/administrator")) {
    navItems = [
      { label: "Dashboard", path: "/admin", icon: <DashboardIcon /> },
      { label: "User Management", path: "/admin/users", icon: <GroupIcon /> },
      { label: "System Settings", path: "/admin/settings", icon: <SettingsIcon /> },
    ];
  } else if (path.startsWith("/administrator")) {
    navItems = [
      { label: "Dashboard", path: "/administrator", icon: <DashboardIcon /> },
      { label: "Class Management", path: "/administrator/classes", icon: <LibraryBooksIcon /> },
      { label: "Reports", path: "/administrator/reports", icon: <AssessmentIcon /> },
      { label: "Resources", path: "/administrator/resources", icon: <DomainIcon /> },
    ];
  } else {
    // Default fallback
    navItems = [
      { label: "Overview", path: "/", icon: <DashboardIcon /> }
    ];
  }

  return (
    <Box sx={{
      width: 260,
      background: "#FFFFFF",
      borderRight: "1px solid #E5E7EB",
      display: "flex",
      flexDirection: "column",
      height: "100%",
    }}>
      <Box sx={{ p: 3, borderBottom: "1px solid #F3F4F6", mb: 2 }}>
        <Typography variant="h6" sx={{ color: "#111827", fontWeight: 800, letterSpacing: -0.5 }}>
          Edu<Box component="span" sx={{ color: "#3B82F6" }}>ERP</Box>
        </Typography>
      </Box>

      <List sx={{ px: 2, flexGrow: 1 }}>
        {navItems.map((item) => {
          const isActive = path === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  borderRadius: "8px",
                  backgroundColor: isActive ? "#EFF6FF" : "transparent",
                  color: isActive ? "#2563EB" : "#4B5563",
                  "&:hover": {
                    backgroundColor: isActive ? "#EFF6FF" : "#F9FAFB",
                    color: isActive ? "#2563EB" : "#111827",
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  color: isActive ? "#2563EB" : "#9CA3AF", 
                  minWidth: 40 
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.label} 
                  primaryTypographyProps={{ 
                    fontSize: "0.875rem", 
                    fontWeight: isActive ? 600 : 500 
                  }} 
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      
      <Box sx={{ p: 3, borderTop: "1px solid #F3F4F6", mt: "auto", display: 'flex', flexDirection: 'column', gap: 2 }}>
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/"
            sx={{
              borderRadius: "8px",
              color: "#EF4444",
              "&:hover": {
                backgroundColor: "#FEF2F2",
              },
            }}
          >
            <ListItemIcon sx={{ color: "#EF4444", minWidth: 40 }}>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </ListItemIcon>
            <ListItemText 
              primary="Log Out" 
              primaryTypographyProps={{ fontSize: "0.875rem", fontWeight: 600 }} 
            />
          </ListItemButton>
        </ListItem>

        <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
          EduERP System v2.0
        </Typography>
      </Box>
    </Box>
  );
};

export default Sidebar;