import type {
  Subtask,
  ActivityStatus,
} from "@/types/activity";

export function getActivityProgress(
  subtasks: Subtask[]
) {
  const totalCount = subtasks.length;

  const completedCount = subtasks.filter(
    (subtask) => subtask.completed
  ).length;

  const progress =
    totalCount > 0
      ? Math.round((completedCount / totalCount) * 100)
      : 0;

  let status: ActivityStatus = "Pending";

  if (totalCount > 0 && completedCount === totalCount) {
    status = "Completed";
  } else if (completedCount > 0) {
    status = "Partially Completed";
  }

  return {
    completedCount,
    totalCount,
    progress,
    status,
  };
}