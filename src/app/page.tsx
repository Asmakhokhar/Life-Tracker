import DashboardLayout from "@/components/layout/DashboardLayout";
import TodayActivities from "@/components/dashboard/TodayActivities";
import WelcomeSection from "@/components/dashboard/WelcomeSection";
import StatsCards from "@/components/dashboard/StatsCards";
import ProgressOverview from "@/components/dashboard/ProgressOverview";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <WelcomeSection />
        <StatsCards />
        <ProgressOverview />
        <TodayActivities />
      </div>
    </DashboardLayout>
  );
}
