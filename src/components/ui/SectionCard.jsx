import { Paper, Stack, Typography, Box, Divider } from "@mui/material";

const SectionCard = ({ title, subtitle, action, children, noPadding = false, sx = {} }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: "16px",
        border: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 14px 40px rgba(17, 24, 39, 0.05)",
        overflow: "hidden",
        ...sx,
      }}
    >
      {(title || action) && (
        <>
          <Box sx={{ p: 3, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
            <Stack spacing={0.5}>
              {title && (
                <Typography variant="h6" sx={{ color: "#111827", fontWeight: 700, letterSpacing: 0 }}>
                  {title}
                </Typography>
              )}
              {subtitle && (
                <Typography variant="body2" sx={{ color: "#6B7280", lineHeight: 1.6 }}>
                  {subtitle}
                </Typography>
              )}
            </Stack>
            {action && <Box>{action}</Box>}
          </Box>
          <Divider sx={{ borderColor: "#E5E7EB" }} />
        </>
      )}
      <Box sx={{ p: noPadding ? 0 : 3 }}>{children}</Box>
    </Paper>
  );
};

export default SectionCard;
