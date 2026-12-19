import { ThemeProvider } from "@/components/dashboard/ThemeProvider";
import { ToastProvider } from "@/components/dashboard/ToastProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
