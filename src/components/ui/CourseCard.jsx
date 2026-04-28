import { Box, Paper, Stack, Typography } from "@mui/material";

const CourseCard = ({ course }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: "14px",
        border: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
        p: 2,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="caption"
            sx={{
              color: "#6B7280",
              fontWeight: 700,
              letterSpacing: 0,
            }}
          >
            {course.id}
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              color: "#111827",
              fontWeight: 700,
              lineHeight: 1.35,
              mt: 0.5,
            }}
          >
            {course.name}
          </Typography>
        </Box>

        <Box
          sx={{
            minWidth: 86,
            borderRadius: "999px",
            border: "1px solid #E5E7EB",
            backgroundColor: "#F9FAFB",
            px: 1.75,
            py: 0.75,
            textAlign: "center",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "#6B7280",
              display: "block",
              fontWeight: 600,
              lineHeight: 1,
              mb: 0.5,
            }}
          >
            Grade
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#111827",
              fontWeight: 800,
              lineHeight: 1,
            }}
          >
            {course.grade}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
};

export default CourseCard;
