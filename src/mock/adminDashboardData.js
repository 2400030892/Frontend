export const adminDashboardData = {
  name: "System Admin",
  scope: "ERP Platform Operations",
  academicYear: "2025-26",
  stats: [
    {
      id: "users",
      label: "Active Users",
      value: "2,418",
      helperText: "Students, staff, and administrators with access",
    },
    {
      id: "roles",
      label: "User Roles",
      value: 12,
      helperText: "Permission groups configured in the ERP",
    },
    {
      id: "uptime",
      label: "System Uptime",
      value: "99.9%",
      helperText: "Availability over the last 30 days",
    },
  ],
  modules: [
    {
      id: "MOD-001",
      name: "Student Records",
      status: "Configured",
      owner: "Registrar Office",
      updatedAt: "Apr 27, 2026",
    },
    {
      id: "MOD-002",
      name: "Attendance",
      status: "Configured",
      owner: "Academic Office",
      updatedAt: "Apr 25, 2026",
    },
    {
      id: "MOD-003",
      name: "Grading",
      status: "Review Needed",
      owner: "Department Heads",
      updatedAt: "Apr 22, 2026",
    },
    {
      id: "MOD-004",
      name: "Communication",
      status: "Configured",
      owner: "Administration",
      updatedAt: "Apr 20, 2026",
    },
  ],
  roleSummary: [
    { id: "ROLE-001", name: "Student", users: 2140, access: "Academic self-service" },
    { id: "ROLE-002", name: "Teacher", users: 164, access: "Classes, grading, records" },
    { id: "ROLE-003", name: "Administrator", users: 38, access: "Operations and reports" },
    { id: "ROLE-004", name: "System Admin", users: 6, access: "Configuration and audit" },
  ],
  operations: [
    {
      id: "OPS-001",
      title: "Role permission review",
      description: "Validate grading access for newly onboarded faculty.",
      status: "In progress",
    },
    {
      id: "OPS-002",
      title: "Backup verification",
      description: "Nightly academic records backup completed successfully.",
      status: "Healthy",
    },
    {
      id: "OPS-003",
      title: "Integration check",
      description: "SMS gateway delivery rate is below the target threshold.",
      status: "Needs attention",
    },
  ],
};
