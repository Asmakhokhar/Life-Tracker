import type { Activity, ActivityStatus } from "@/types/activity";

interface ActivityProgress {
  completedCount: number;
  totalCount: number;
  progress: number;
  status: ActivityStatus;
}

export function getActivityProgress(
  activity: Activity
): ActivityProgress {
  if (activity.subtasks.length === 0) {
    return {
      completedCount: activity.completed ? 1 : 0,
      totalCount: 1,
      progress: activity.completed ? 100 : 0,
      status: activity.completed ? "Completed" : "Pending",
    };
  }

  const completedCount = activity.subtasks.filter(
    (subtask) => subtask.completed
  ).length;

  const totalCount = activity.subtasks.length;

  const progress = Math.round(
    (completedCount / totalCount) * 100
  );

  let status: ActivityStatus = "Pending";

  if (completedCount === totalCount) {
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