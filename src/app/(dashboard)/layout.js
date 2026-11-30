import DashboardShell from "./dashboard-shell";

export const metadata = {
  title: "Workspace",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}