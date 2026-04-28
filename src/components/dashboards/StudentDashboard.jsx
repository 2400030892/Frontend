import MainLayout from "../../layout/MainLayout";
import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import CourseCard from "../ui/CourseCard";
import StatCard from "../ui/StatCard";
import { studentDashboardData } from "../../mock/studentDashboardData";

const StudentDashboard = () => {
  const student = studentDashboardData;

  const stats = [
    {
      id: "gpa",
      label: "GPA",
      value: student.gpa.toFixed(2),
      helperText: "Current cumulative academic performance",
    },
    {
      id: "attendance",
      label: "Attendance",
      value: `${student.attendance}%`,
      helperText: "Overall attendance across enrolled courses",
    },
    {
      id: "courses",
      label: "Total Courses",
      value: student.courses.length,
      helperText: "Active courses in the current academic term",
    },
  ];

  return (
    <MainLayout>
      <Box
        sx={{
          width: "100%",
          maxWidth: 1180,
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                color: "#111827",
                fontWeight: 800,
                letterSpacing: 0,
                mb: 0.75,
              }}
            >
              Welcome back, {student.name}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#6B7280",
                maxWidth: 640,
                lineHeight: 1.7,
              }}
            >
              Here is your academic overview for the current term.
            </Typography>
          </Box>

          <Box
            sx={{
              borderRadius: "999px",
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
              color: "#374151",
              fontSize: 14,
              fontWeight: 700,
              px: 2,
              py: 1,
              boxShadow: "0 8px 24px rgba(17, 24, 39, 0.04)",
            }}
          >
            {student.term} / AY {student.academicYear}
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: 2.5,
          }}
        >
          {stats.map((stat) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              helperText={stat.helperText}
            />
          ))}
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.7fr) minmax(320px, 0.9fr)",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 14px 40px rgba(17, 24, 39, 0.05)",
              p: 3,
            }}
          >
            <Stack spacing={2.5}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: "#111827",
                    fontWeight: 800,
                    letterSpacing: 0,
                  }}
                >
                  Enrolled Courses
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#6B7280",
                    mt: 0.5,
                  }}
                >
                  Course performance and current grades
                </Typography>
              </Box>

              <Stack spacing={1.5}>
                {student.courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </Stack>
            </Stack>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 14px 40px rgba(17, 24, 39, 0.05)",
              p: 3,
            }}
          >
            <Stack spacing={2.25}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: "#111827",
                    fontWeight: 800,
                    letterSpacing: 0,
                  }}
                >
                  Recent Activity
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#6B7280",
                    mt: 0.5,
                  }}
                >
                  Latest academic updates and reminders
                </Typography>
              </Box>

              <Divider sx={{ borderColor: "#E5E7EB" }} />

              <Stack spacing={2}>
                {student.recentActivity.map((activity) => (
                  <Box key={activity.id}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#111827",
                        fontWeight: 700,
                        mb: 0.5,
                      }}
                    >
                      {activity.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6B7280",
                        lineHeight: 1.6,
                        mb: 0.75,
                      }}
                    >
                      {activity.description}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#9CA3AF",
                        fontWeight: 600,
                      }}
                    >
                      {activity.timestamp}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Paper>
        </Box>
      </Box>
    </MainLayout>
  );
};

export default StudentDashboard;
