import { Box, Divider, LinearProgress, Stack, Typography } from "@mui/material";
import MainLayout from "../../layout/MainLayout";
import DashboardPanel from "../ui/DashboardPanel";
import StatCard from "../ui/StatCard";
import { administratorDashboardData } from "../../mock/administratorDashboardData";

const SchoolAdminDashboard = () => {
  const administrator = administratorDashboardData;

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
              Institutional Operations
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#6B7280",
                maxWidth: 700,
                lineHeight: 1.7,
              }}
            >
              Oversee resources, operational workflows, and institutional reporting.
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
            {administrator.institution} / AY {administrator.academicYear}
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
          {administrator.stats.map((stat) => (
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
              title="Resource Utilization"
              subtitle="Facilities and services available for academic operations"
            >
              <Stack spacing={2.5}>
                {administrator.resources.map((resource) => {
                  const usage = Math.round((resource.available / resource.total) * 100);

                  return (
                    <Box key={resource.id}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 2,
                          mb: 1,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="subtitle2"
                            sx={{
                              color: "#111827",
                              fontWeight: 800,
                            }}
                          >
                            {resource.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#6B7280",
                              mt: 0.25,
                            }}
                          >
                            {resource.available} of {resource.total} available
                          </Typography>
                        </Box>

                        <Typography
                          variant="caption"
                          sx={{
                            borderRadius: "999px",
                            border: "1px solid #E5E7EB",
                            color: "#374151",
                            fontWeight: 700,
                            px: 1.25,
                            py: 0.5,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {resource.status}
                        </Typography>
                      </Box>

                      <LinearProgress
                        variant="determinate"
                        value={usage}
                        sx={{
                          height: 8,
                          borderRadius: "999px",
                          backgroundColor: "#F3F4F6",
                          "& .MuiLinearProgress-bar": {
                            borderRadius: "999px",
                            backgroundColor: "#9CA3AF",
                          },
                        }}
                      />
                    </Box>
                  );
                })}
              </Stack>
            </DashboardPanel>

            <DashboardPanel
              title="Operational Priorities"
              subtitle="Cross-department work that needs administrative oversight"
            >
              <Stack divider={<Divider sx={{ borderColor: "#E5E7EB" }} />} spacing={0}>
                {administrator.operations.map((operation) => (
                  <Box
                    key={operation.id}
                    sx={{
                      py: 2,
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
                      {operation.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6B7280",
                        lineHeight: 1.6,
                      }}
                    >
                      {operation.description}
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
                      Owner: {operation.owner}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </DashboardPanel>
          </Stack>

          <DashboardPanel
            title="Reports"
            subtitle="Institutional reports prepared for leadership review"
          >
            <Stack spacing={2}>
              {administrator.reports.map((report) => (
                <Box
                  key={report.id}
                  sx={{
                    borderRadius: "14px",
                    border: "1px solid #E5E7EB",
                    p: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "#111827",
                        fontWeight: 800,
                        lineHeight: 1.4,
                      }}
                    >
                      {report.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        borderRadius: "999px",
                        border: "1px solid #E5E7EB",
                        color: "#374151",
                        fontWeight: 700,
                        px: 1.25,
                        py: 0.5,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {report.status}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6B7280",
                      mt: 1,
                    }}
                  >
                    Updated {report.updatedAt}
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

export default SchoolAdminDashboard;
