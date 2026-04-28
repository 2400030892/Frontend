import { Box, Divider, Stack, Typography } from "@mui/material";
import MainLayout from "../../layout/MainLayout";
import DashboardPanel from "../ui/DashboardPanel";
import StatCard from "../ui/StatCard";
import { teacherDashboardData } from "../../mock/teacherDashboardData";

const TeacherDashboard = () => {
  const teacher = teacherDashboardData;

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
              Welcome back, {teacher.name}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#6B7280",
                maxWidth: 660,
                lineHeight: 1.7,
              }}
            >
              Manage classes, student records, grading, and today&apos;s academic schedule.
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
            {teacher.department} / {teacher.term}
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
          {teacher.stats.map((stat) => (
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
              lg: "minmax(0, 1.45fr) minmax(320px, 0.95fr)",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Stack spacing={3}>
            <DashboardPanel
              title="Class Management"
              subtitle="Student records, attendance health, and pending grading by class"
            >
              <Stack divider={<Divider sx={{ borderColor: "#E5E7EB" }} />} spacing={0}>
                {teacher.classes.map((classItem) => (
                  <Box
                    key={classItem.id}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "minmax(0, 1fr) auto",
                      },
                      gap: 2,
                      py: 2,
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
                        {classItem.id} / {classItem.section}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          color: "#111827",
                          fontWeight: 800,
                          mt: 0.5,
                        }}
                      >
                        {classItem.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#6B7280",
                          mt: 0.75,
                          lineHeight: 1.6,
                        }}
                      >
                        {classItem.students} students / {classItem.attendance}% average attendance
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        alignSelf: "center",
                        borderRadius: "999px",
                        border: "1px solid #E5E7EB",
                        backgroundColor: "#F9FAFB",
                        color: "#111827",
                        fontSize: 14,
                        fontWeight: 800,
                        px: 2,
                        py: 1,
                        textAlign: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {classItem.pendingGrades} to grade
                    </Box>
                  </Box>
                ))}
              </Stack>
            </DashboardPanel>

            <DashboardPanel
              title="Grading Queue"
              subtitle="Assignments and assessments waiting for evaluation"
            >
              <Stack spacing={2}>
                {teacher.gradingQueue.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      borderRadius: "14px",
                      border: "1px solid #E5E7EB",
                      p: 2,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "#111827",
                        fontWeight: 800,
                        mb: 0.75,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6B7280",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.course} / {item.submissions}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#9CA3AF",
                        display: "block",
                        fontWeight: 700,
                        mt: 1,
                      }}
                    >
                      {item.due}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </DashboardPanel>
          </Stack>

          <DashboardPanel
            title="Today&apos;s Schedule"
            subtitle="Classes, labs, and mentoring sessions planned for today"
          >
            <Stack spacing={2}>
              {teacher.schedule.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    borderRadius: "14px",
                    border: "1px solid #E5E7EB",
                    p: 2,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#6B7280",
                      fontWeight: 800,
                      letterSpacing: 0,
                    }}
                  >
                    {item.time}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: "#111827",
                      fontWeight: 800,
                      mt: 0.75,
                    }}
                  >
                    {item.course}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6B7280",
                      lineHeight: 1.6,
                      mt: 0.5,
                    }}
                  >
                    {item.section} / {item.room}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </DashboardPanel>
        </Box>
      </Box>
    </MainLayout>
  );
};

export default TeacherDashboard;
