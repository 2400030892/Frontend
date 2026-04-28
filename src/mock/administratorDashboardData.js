export const administratorDashboardData = {
  name: "Rohan Menon",
  institution: "North Valley College",
  academicYear: "2025-26",
  stats: [
    {
      id: "students",
      label: "Total Students",
      value: "2,140",
      helperText: "Currently enrolled across all programs",
    },
    {
      id: "staff",
      label: "Faculty & Staff",
      value: 286,
      helperText: "Academic and administrative personnel",
    },
    {
      id: "reports",
      label: "Reports Ready",
      value: 18,
      helperText: "Operational reports prepared this month",
    },
  ],
  resources: [
    {
      id: "RES-001",
      name: "Classrooms",
      available: 42,
      total: 48,
      status: "Available",
    },
    {
      id: "RES-002",
      name: "Computer Labs",
      available: 6,
      total: 8,
      status: "High usage",
    },
    {
      id: "RES-003",
      name: "Transport Routes",
      available: 14,
      total: 14,
      status: "Operational",
    },
  ],
  operations: [
    {
      id: "OPR-001",
      title: "Admissions review",
      description: "Finalize capacity planning for first-year programs.",
      owner: "Admissions Office",
    },
    {
      id: "OPR-002",
      title: "Exam logistics",
      description: "Approve invigilation schedule and classroom allocations.",
      owner: "Examination Cell",
    },
    {
      id: "OPR-003",
      title: "Fee reconciliation",
      description: "Review pending payment exceptions with finance team.",
      owner: "Accounts Office",
    },
  ],
  reports: [
    {
      id: "RPT-001",
      name: "Monthly Attendance Summary",
      status: "Ready",
      updatedAt: "Apr 28, 2026",
    },
    {
      id: "RPT-002",
      name: "Department Performance Review",
      status: "Draft",
      updatedAt: "Apr 27, 2026",
    },
    {
      id: "RPT-003",
      name: "Resource Utilization Report",
      status: "Ready",
      updatedAt: "Apr 26, 2026",
    },
  ],
};
