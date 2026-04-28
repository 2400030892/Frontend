import { Box, Typography } from "@mui/material";

const PageHeader = ({ title, subtitle, action }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        gap: 2,
        flexWrap: "wrap",
        mb: 4,
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            color: "#111827",
            fontWeight: 800,
            letterSpacing: 0,
            mb: subtitle ? 0.75 : 0,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="body1"
            sx={{
              color: "#6B7280",
              maxWidth: 640,
              lineHeight: 1.7,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  );
};

export default PageHeader;
