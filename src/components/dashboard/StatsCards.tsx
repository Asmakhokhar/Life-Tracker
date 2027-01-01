"use client";
import {
  CheckCircle2,
  Clock3,
  CircleDashed,
} from "lucide-react";

import { useActivityStats } from "@/hooks/useActivityStats";

function StatsCards() {
  const {
    completed,
    partiallyCompleted,
    pending,
  } = useActivityStats();

  const stats = [
    {
      label: "Completed",
      count: completed,
      icon: CheckCircle2,
      color: "text-[#477657]",
      background: "bg-[#E2EEE5]",
    },
    {
      label: "Partially Completed",
      count: partiallyCompleted,
      icon: Clock3,
      color: "text-[#967548]",
      background: "bg-[#F3EBDD]",
    },
    {
      label: "Pending",
      count: pending,
      icon: CircleDashed,
      color: "text-[#777F78]",
      background: "bg-[#EEECE8]",
    },
  ];

  return (
    <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#E7E5DF] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#777F78]">
                {stat.label}
              </p>

              <div className={`rounded-xl p-2 ${stat.background}`}>
                <Icon size={20} className={stat.color} />
              </div>
            </div>

            <h3 className="mt-4 text-3xl font-semibold text-[#343B35]">
              {stat.count}
            </h3>
          </div>
        );
      })}
    </section>
  );
}

export default StatsCards;
