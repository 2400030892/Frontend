import { Box, Typography } from "@mui/material";

const Topbar = () => {
  return (
    <Box sx={{
      height: 60,
      display: "flex",
      alignItems: "center",
      px: 3,
      borderBottom: "1px solid #E5E7EB",
      background: "#fff"
    }}>
      <Typography variant="h6">
        Dashboard
      </Typography>
    </Box>
  );
};

export default Topbar;