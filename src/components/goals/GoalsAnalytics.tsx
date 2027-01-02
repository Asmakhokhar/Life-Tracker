"use client";
import {
  UserRound,
  BriefcaseBusiness,
  HeartPulse,
  BookOpen,
  Wallet,
  Shapes,
  ChartNoAxesCombined,
} from "lucide-react";

import { useGoalCategoryStats } from "@/hooks/goals/useGoalCategoryStats";

const categoryStyles = {
  Personal: {
    icon: UserRound,
    color: "#71977C",
    background: "#E2EEE5",
  },
  Career: {
    icon: BriefcaseBusiness,
    color: "#8A9BBA",
    background: "#E9EDF5",
  },
  Health: {
    icon: HeartPulse,
    color: "#C47F7F",
    background: "#F5E7E5",
  },
  Learning: {
    icon: BookOpen,
    color: "#A58AB8",
    background: "#F0EAF4",
  },
  Finance: {
    icon: Wallet,
    color: "#C49A65",
    background: "#F5EDE2",
  },
  Other: {
    icon: Shapes,
    color: "#858B85",
    background: "#EEECE8",
  },
};

export default function GoalsAnalytics() {
  const categoryStats = useGoalCategoryStats();

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-[#343B35]">
          Goals by Category
        </h2>
        <p className="mt-1 text-sm text-[#858B85]">
          See where your goals are focused.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2EEE5] text-[#71977C]">
            <ChartNoAxesCombined size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-[#343B35]">
              Category Breakdown
            </h3>
            <p className="text-xs text-[#858B85]">
              Distribution of your goals
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {categoryStats.map((item) => {
            const style = categoryStyles[item.category];
            const Icon = style.icon;

            return (
              <div key={item.category}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{
                        color: style.color,
                        backgroundColor: style.background,
                      }}
                    >
                      <Icon size={16} />
                    </div>

                    <span className="text-sm font-medium text-[#343B35]">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#858B85]">
                      {item.count} {item.count === 1 ? "goal" : "goals"}
                    </span>
                    <span className="w-10 text-right text-xs font-semibold text-[#343B35]">
                      {item.percentage}%
                    </span>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#EEECE8]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: style.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
