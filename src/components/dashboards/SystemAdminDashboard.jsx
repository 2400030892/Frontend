import { Box, Divider, Stack, Typography } from "@mui/material";
import MainLayout from "../../layout/MainLayout";
import DashboardPanel from "../ui/DashboardPanel";
import StatCard from "../ui/StatCard";
import { adminDashboardData } from "../../mock/adminDashboardData";

const SystemAdminDashboard = () => {
  const admin = adminDashboardData;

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
              Admin Control Center
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#6B7280",
                maxWidth: 680,
                lineHeight: 1.7,
              }}
            >
              Configure ERP modules, manage user roles, and monitor platform operations.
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
            {admin.scope} / AY {admin.academicYear}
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
          {admin.stats.map((stat) => (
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
              title="ERP Module Configuration"
              subtitle="Operational readiness for student records, attendance, grading, and communication"
            >
              <Stack divider={<Divider sx={{ borderColor: "#E5E7EB" }} />} spacing={0}>
                {admin.modules.map((module) => (
                  <Box
                    key={module.id}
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
                        {module.id} / {module.owner}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          color: "#111827",
                          fontWeight: 800,
                          mt: 0.5,
                        }}
                      >
                        {module.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#6B7280",
                          mt: 0.75,
                        }}
                      >
                        Last updated {module.updatedAt}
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
                      {module.status}
                    </Box>
                  </Box>
                ))}
              </Stack>
            </DashboardPanel>

            <DashboardPanel
              title="System Operations"
              subtitle="Configuration tasks, audits, and integration health"
            >
              <Stack spacing={2}>
                {admin.operations.map((operation) => (
                  <Box
                    key={operation.id}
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
                        }}
                      >
                        {operation.title}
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
                        {operation.status}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6B7280",
                        lineHeight: 1.6,
                        mt: 1,
                      }}
                    >
                      {operation.description}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </DashboardPanel>
          </Stack>

          <DashboardPanel
            title="User Role Matrix"
            subtitle="Access groups currently configured for the institution"
          >
            <Stack divider={<Divider sx={{ borderColor: "#E5E7EB" }} />} spacing={0}>
              {admin.roleSummary.map((role) => (
                <Box
                  key={role.id}
                  sx={{
                    py: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      mb: 0.75,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "#111827",
                        fontWeight: 800,
                      }}
                    >
                      {role.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#111827",
                        fontWeight: 800,
                      }}
                    >
                      {role.users}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6B7280",
                      lineHeight: 1.6,
                    }}
                  >
                    {role.access}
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

export default SystemAdminDashboard;
