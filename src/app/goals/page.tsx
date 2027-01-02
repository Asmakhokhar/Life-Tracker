
import GoalsOverview from "@/components/goals/GoalsOverview";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function GoalsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-[#343B35]">
            My Goals
          </h1>

          <p className="mt-1 text-sm text-[#858B85]">
            Set meaningful goals and turn your dreams into progress.
          </p>
        </div>
        <GoalsOverview />
      </div>
    </DashboardLayout>
  );
}
