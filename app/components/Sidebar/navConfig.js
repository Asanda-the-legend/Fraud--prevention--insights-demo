// app/components/Sidebar/navConfig.js

export const navConfig = {
  admin: [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Users", href: "/admin/users" },
    { label: "Claims", href: "/admin/claims" },
    { label: "Analytics", href: "/admin/analytics" },
    { label: "Settings", href: "/admin/settings" },
  ],

  insurer: [
    { label: "Dashboard", href: "/insurer/dashboard" },
    { label: "Policies", href: "/insurer/policies" },
    { label: "Claims", href: "/insurer/claims" },
  ],

  investigator: [
    { label: "Dashboard", href: "/investigator/dashboard" },
    { label: "Investigations", href: "/investigator/investigations" },
    { label: "Map", href: "/investigator/map" },
  ],

  claims_agent: [
    { label: "Dashboard", href: "/claims_agent/dashboard" },
    { label: "Claims Queue", href: "/claims_agent/claims" },
  ],

  customer: [
    { label: "My Claims", href: "/customer/claims" },
    { label: "My Policies", href: "/customer/policies" },
  ],

  executive: [
    { label: "Dashboard", href: "/executive/dashboard" },
    { label: "Reports", href: "/executive/reports" },
    { label: "Analytics", href: "/executive/analytics" },
  ],

  auditor: [
    { label: "Audit Logs", href: "/auditor/logs" },
    { label: "Reports", href: "/auditor/reports" },
  ],
};