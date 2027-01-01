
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

    activities.forEach((activity) => {
      const { status } = getActivityProgress(activity);

      if (status === "Completed") {
        stats.completed++;
      } else if (status === "Partially Completed") {
        stats.partiallyCompleted++;
      } else {
        stats.pending++;
      }
    });

    if (stats.total > 0) {
      stats.completionRate = Math.round(
        (stats.completed / stats.total) * 100
      );
    }

    return stats;
  }, [activities]);
}
