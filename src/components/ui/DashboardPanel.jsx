import { Paper, Stack, Typography } from "@mui/material";

const DashboardPanel = ({ title, subtitle, children, sx = {} }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: "16px",
        border: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 14px 40px rgba(17, 24, 39, 0.05)",
        p: 3,
        ...sx,
      }}
    >
      <Stack spacing={2.5}>
        <Stack spacing={0.5}>
          <Typography
            variant="h6"
            sx={{
              color: "#111827",
              fontWeight: 800,
              letterSpacing: 0,
            }}
          >
            {title}
          </Typography>

          {subtitle ? (
            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                lineHeight: 1.6,
              }}
            >
              {subtitle}
            </Typography>
          ) : null}
        </Stack>

        {children}
      </Stack>
    </Paper>
  );
};

export default DashboardPanel;
