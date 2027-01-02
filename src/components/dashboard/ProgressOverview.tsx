
"use client";

import { TrendingUp } from "lucide-react";
import { useActivityStats } from "@/hooks/useActivityStats";

export default function ProgressOverview() {
  const { completionRate, total } = useActivityStats();

  return (
    <section className="rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#343B35]">
            Overall Progress
          </h2>
          <p className="mt-1 text-sm text-[#858B85]">
            Your activity completion at a glance
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCE8DF]">
          <TrendingUp size={20} className="text-[#477657]" />
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-[#777F78]">
          Completion rate
        </span>

        <span className="text-2xl font-semibold text-[#343B35]">
          {completionRate}%
        </span>
      </div>

      <div
        className="h-3 w-full overflow-hidden rounded-full bg-[#EEECE8]"
        role="progressbar"
        aria-label="Overall activity completion"
        aria-valuenow={completionRate}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-[#8AA693] transition-all duration-500"
          style={{ width: `${completionRate}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-[#858B85]">
        {total === 0
          ? "Add your first activity to start tracking progress."
          : "Keep going! Every completed activity counts."}
      </p>
    </section>
  );
}
