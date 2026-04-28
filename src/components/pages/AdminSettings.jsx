import MainLayout from "../../layout/MainLayout";
import PageHeader from "../ui/PageHeader";
import SectionCard from "../ui/SectionCard";
import { Box, Typography, Switch, Divider, Stack } from "@mui/material";

const AdminSettings = () => {
  const SettingRow = ({ title, description, defaultChecked }) => (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 2 }}>
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 600, color: "#111827" }}>{title}</Typography>
        <Typography variant="caption" sx={{ color: "#6B7280" }}>{description}</Typography>
      </Box>
      <Switch defaultChecked={defaultChecked} color="primary" />
    </Box>
  );

  return (
    <MainLayout>
      <PageHeader 
        title="ERP Settings" 
        subtitle="Configure global system preferences and operational defaults."
      />
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3, maxWidth: 800 }}>
        <SectionCard title="Email Notifications" subtitle="Manage automated emails sent to users.">
          <Stack divider={<Divider />}>
            <SettingRow title="Weekly Attendance Reports" description="Send automated attendance summaries every Friday." defaultChecked={true} />
            <SettingRow title="Grade Publishing Alerts" description="Notify students when new grades are published." defaultChecked={true} />
            <SettingRow title="Failed Login Warnings" description="Alert administrators when multiple failed logins occur." defaultChecked={false} />
          </Stack>
        </SectionCard>

        <SectionCard title="System Availability" subtitle="Control general access windows for the ERP platform.">
          <Stack divider={<Divider />}>
            <SettingRow title="Maintenance Mode" description="Disable non-admin logins across the platform." defaultChecked={false} />
            <SettingRow title="Allow Guest Access" description="Permit anonymous users to view public resources." defaultChecked={false} />
          </Stack>
        </SectionCard>
      </Box>
    </MainLayout>
  );
};

export default AdminSettings;
