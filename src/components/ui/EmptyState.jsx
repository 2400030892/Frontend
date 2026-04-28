import { Box, Typography } from "@mui/material";

const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  minHeight = 300,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight,
        p: 4,
        textAlign: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        border: "1px dashed #D1D5DB",
      }}
    >
      {Icon && (
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            backgroundColor: "#F3F4F6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
            color: "#9CA3AF",
          }}
        >
          <Icon sx={{ fontSize: 24 }} />
        </Box>
      )}
      <Typography
        variant="h6"
        sx={{
          color: "#111827",
          fontWeight: 700,
          mb: 1,
        }}
      >
        {title}
      </Typography>
      {description && (
        <Typography
          variant="body2"
          sx={{
            color: "#6B7280",
            maxWidth: 400,
            mb: action ? 3 : 0,
            lineHeight: 1.6,
          }}
        >
          {description}
        </Typography>
      )}
      {action && <Box>{action}</Box>}
    </Box>
  );
};

export default EmptyState;
