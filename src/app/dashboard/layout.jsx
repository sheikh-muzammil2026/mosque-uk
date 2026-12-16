import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = {
  title: "Mosque Admin Dashboard | Full Website & TV Control",
  description:
    "Manage daily UK Salah times, Jumu'ah shifts, announcements, Hadith, services, Imams, trustees, donations, FAQs, location, and 36\"+ mosque hall TV overrides.",
};

export default function DashboardLayout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}
