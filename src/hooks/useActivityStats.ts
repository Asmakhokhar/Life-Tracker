import { useMemo } from "react";
import { useActivityStore } from "@/store/useActivityStore";
import { getActivityProgress } from "@/lib/activity-utils";

export function useActivityStats() {
  const activities = useActivityStore((state) => state.activities);

  return useMemo(() => {
    const stats = {
      total: activities.length,
      completed: 0,
      partiallyCompleted: 0,
      pending: 0,
      completionRate: 0,
    };

    let totalCompleted = 0;
    let totalTasks = 0;

    activities.forEach((activity) => {
      const { status, completedCount, totalCount } =
        getActivityProgress(activity);

      totalCompleted += completedCount;
      totalTasks += totalCount;

      if (status === "Completed") {
        stats.completed++;
      } else if (status === "Partially Completed") {
        stats.partiallyCompleted++;
      } else {
        stats.pending++;
      }
    });

    if (totalTasks > 0) {
      stats.completionRate = Math.round(
        (totalCompleted / totalTasks) * 100
      );
    }

    return stats;
  }, [activities]);
}
