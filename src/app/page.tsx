
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Home() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-semibold text-[#343B35]">
        Welcome to LIFE.
      </h1>

      <p className="mt-2 text-sm text-[#858B85]">
        Manage your life, one day at a time.
      </p>
    </DashboardLayout>
  );
}
