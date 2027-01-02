import type { Goal, GoalStatus } from "@/types/goal";

interface GoalProgress {
  completedCount: number;
  totalCount: number;
  progress: number;
  status: GoalStatus;
}

export function getGoalProgress(goal: Goal): GoalProgress {
  const totalCount = goal.milestones.length;

  const completedCount = goal.milestones.filter(
    (milestone) => milestone.completed,
  ).length;

  const progress =
    totalCount > 0
      ? Math.round((completedCount / totalCount) * 100)
      : 0;

  let status: GoalStatus = "Not Started";

  if (totalCount > 0 && completedCount === totalCount) {
    status = "Completed";
  } else if (completedCount > 0) {
    status = "In Progress";
  }

  return {
    completedCount,
    totalCount,
    progress,
    status,
  };
}
