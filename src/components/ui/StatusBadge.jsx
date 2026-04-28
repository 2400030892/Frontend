import { Box } from "@mui/material";

const StatusBadge = ({ status, variant = "default" }) => {
  // Map standard status text to colors
  const getColorMapping = () => {
    switch (status?.toLowerCase()) {
      case "active":
      case "present":
      case "completed":
      case "a":
      case "a-":
      case "good":
      case "resolved":
      case "available":
        return { bg: "#D1FAE5", text: "#065F46", dot: "#10B981" };
      case "pending":
      case "late":
      case "b":
      case "b+":
      case "in progress":
      case "maintenance":
        return { bg: "#FEF3C7", text: "#92400E", dot: "#F59E0B" };
      case "absent":
      case "f":
      case "c":
      case "failed":
      case "critical":
      case "busy":
        return { bg: "#FEE2E2", text: "#991B1B", dot: "#EF4444" };
      default:
        return { bg: "#F3F4F6", text: "#374151", dot: "#9CA3AF" };
    }
  };

  const colors = getColorMapping();

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        backgroundColor: colors.bg,
        color: colors.text,
        fontSize: "0.8125rem",
        fontWeight: 600,
        px: 1.5,
        py: 0.5,
        borderRadius: "9999px",
      }}
    >
      {variant === "dot" && (
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: colors.dot,
          }}
        />
      )}
      {status}
    </Box>
  );
};

export default StatusBadge;
