import { Box } from "@mui/material";

const Card = ({ children }) => {
  return (
    <Box sx={{
      background: "#fff",
      borderRadius: "16px",
      p: 2,
      boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
    }}>
      {children}
    </Box>
  );
};

export default Card;