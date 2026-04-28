import { Box, Paper, Stack, Typography } from "@mui/material";

const StatCard = ({ label, value, helperText }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: "16px",
        border: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 14px 40px rgba(17, 24, 39, 0.06)",
        p: 3,
      }}
    >
      <Stack spacing={2}>
        <Box
          sx={{
            width: 36,
            height: 4,
            borderRadius: "999px",
            backgroundColor: "#D1D5DB",
          }}
        />

        <Box>
          <Typography
            variant="body2"
            sx={{
              color: "#6B7280",
              fontWeight: 600,
              mb: 0.75,
            }}
          >
            {label}
          </Typography>

          <Typography
            variant="h4"
            sx={{
              color: "#111827",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: 0,
            }}
          >
            {value}
          </Typography>
        </Box>

        {helperText ? (
          <Typography
            variant="body2"
            sx={{
              color: "#6B7280",
              lineHeight: 1.6,
            }}
          >
            {helperText}
          </Typography>
        ) : null}
      </Stack>
    </Paper>
  );
};

export default StatCard;
