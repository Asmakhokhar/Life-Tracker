import { useMemo } from "react";
import { useGoalStore } from "@/store/goals/useGoalStore";
import { getGoalProgress } from "@/lib/goal-utils";

export function useGoalStats() {
  const goals = useGoalStore((state) => state.goals);

  return useMemo(() => {
    const stats = {
      total: goals.length,
      active: 0,
      completed: 0,
      notStarted: 0,
      completionRate: 0,
    };

    let totalMilestones = 0;
    let completedMilestones = 0;

    goals.forEach((goal) => {
      const { status, totalCount, completedCount } =
        getGoalProgress(goal);

      totalMilestones += totalCount;
      completedMilestones += completedCount;

      if (status === "Completed") {
        stats.completed++;
      } else if (status === "In Progress") {
        stats.active++;
      } else {
        stats.notStarted++;
      }
    });

    if (totalMilestones > 0) {
      stats.completionRate = Math.round(
        (completedMilestones / totalMilestones) * 100,
      );
    }

    return stats;
  }, [goals]);
}
