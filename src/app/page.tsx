
import DashboardLayout from "@/components/layout/DashboardLayout";
import Welcome from "@/components/dashboard/WelcomeSection"
import StatsSection from "@/components/dashboard/StatsCards";

export default function Home() {
  return (
    <DashboardLayout>
      <Welcome />
      <StatsSection />
    </DashboardLayout>
  );
}
