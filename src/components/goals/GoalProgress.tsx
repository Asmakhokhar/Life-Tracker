"use client";
import {
  Target,
  TrendingUp,
  CheckCircle2,
  CircleDashed,
} from "lucide-react";

import { useGoalStats } from "@/hooks/goals/useGoalStats";

export default function GoalProgress() {
  const stats = useGoalStats();

  const progressItems = [
    {
      label: "Completed Goals",
      value: stats.completed,
      total: stats.total,
      icon: CheckCircle2,
      color: "#71977C",
      background: "#E2EEE5",
    },
    {
      label: "In Progress",
      value: stats.active,
      total: stats.total,
      icon: TrendingUp,
      color: "#8A9BBA",
      background: "#E9EDF5",
    },
    {
      label: "Not Started",
      value: stats.notStarted,
      total: stats.total,
      icon: CircleDashed,
      color: "#C49A65",
      background: "#F5EDE2",
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-[#343B35]">
          Goal Progress
        </h2>
        <p className="mt-1 text-sm text-[#858B85]">
          A quick look at how far you have come.
        </p>
      </div>

      {/* Overall progress */}
      <div className="rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E2EEE5] text-[#71977C]">
              <Target size={25} />
            </div>

            <div>
              <h3 className="font-semibold text-[#343B35]">
                Overall Completion
              </h3>
              <p className="mt-1 text-xs text-[#858B85]">
                Across all your goal milestones
              </p>
            </div>
          </div>

          <span className="text-3xl font-semibold text-[#71977C]">
            {stats.completionRate}%
          </span>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#EEECE8]">
          <div
            className="h-full rounded-full bg-[#71977C] transition-all duration-700"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-[#858B85]">
          <span>Keep making progress</span>
          <span>{stats.total} total goals</span>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {progressItems.map((item) => {
          const Icon = item.icon;

          const percentage =
            item.total > 0
              ? Math.round((item.value / item.total) * 100)
              : 0;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-5"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: item.background,
                    color: item.color,
                  }}
                >
                  <Icon size={20} />
                </div>

                <span className="text-xs font-medium text-[#858B85]">
                  {percentage}%
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold text-[#343B35]">
                {item.value}
              </h3>

              <p className="mt-1 text-sm text-[#858B85]">
                {item.label}
              </p>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#EEECE8]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
