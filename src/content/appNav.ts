import type { AppNavItem } from "@/components/app/AppLayout";

export const DASHBOARD_NAV: AppNavItem[] = [
  { label: "Home", href: "/dashboard" },
  { label: "Projects", href: "/dashboard/projects" },
  { label: "Tasks", href: "/dashboard/tasks" },
  { label: "Learning", href: "/dashboard/learning" },
  { label: "Certificates", href: "/dashboard/certificates" },
  { label: "Settings", href: "/dashboard/settings" },
];

export const ADMIN_NAV: AppNavItem[] = [
  { label: "Overview", href: "/admin" },
  { label: "Applications", href: "/admin/applications" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Certificates", href: "/admin/certificates" },
  { label: "Announcements", href: "/admin/announcements" },
];
