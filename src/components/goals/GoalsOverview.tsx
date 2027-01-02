"use client";
import { Target, TrendingUp, Trophy } from "lucide-react";
import { useGoalStats } from "@/hooks/goals/useGoalStats";

const overviewItems = [
  {
    title: "Total Goals",
    key: "total" as const,
    icon: Target,
    background: "bg-[#DCE8DF]",
    color: "text-[#477657]",
  },
  {
    title: "In Progress",
    key: "active" as const,
    icon: TrendingUp,
    background: "bg-[#EEECE8]",
    color: "text-[#777F78]",
  },
  {
    title: "Completed",
    key: "completed" as const,
    icon: Trophy,
    background: "bg-[#E8E5DC]",
    color: "text-[#8B7958]",
  },
];

export default function GoalsOverview() {
  const stats = useGoalStats();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {overviewItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.key}
            className="rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#858B85]">
                {item.title}
              </p>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.background}`}
              >
                <Icon size={19} className={item.color} />
              </div>
            </div>

            <p className="mt-4 text-2xl font-semibold text-[#343B35]">
              {stats[item.key]}
            </p>
          </div>
        );
      })}
    </div>
  );
}
