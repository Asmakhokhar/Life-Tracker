
import { useMemo, useState } from "react";
import type { Goal } from "@/types/goal";
import { getGoalProgress } from "@/lib/goal-utils";

export type GoalSortOption =
  | "newest"
  | "oldest"
  | "alphabetical"
  | "deadline"
  | "progress";

export function useGoalSort(goals: Goal[]) {
  const [sortBy, setSortBy] = useState<GoalSortOption>("newest");

  const sortedGoals = useMemo(() => {
    const result = [...goals];

    switch (sortBy) {
      case "newest":
        return result.sort((a, b) => b.id - a.id);

      case "oldest":
        return result.sort((a, b) => a.id - b.id);

      case "alphabetical":
        return result.sort((a, b) =>
          a.title.localeCompare(b.title)
        );

      case "deadline":
        return result.sort((a, b) => {
          if (!a.targetDate) return 1;
          if (!b.targetDate) return -1;

          return (
            new Date(a.targetDate).getTime() -
            new Date(b.targetDate).getTime()
          );
        });

      case "progress":
        return result.sort(
          (a, b) =>
            getGoalProgress(b).progress -
            getGoalProgress(a).progress
        );

      default:
        return result;
    }
  }, [goals, sortBy]);

  return {
    sortBy,
    setSortBy,
    sortedGoals,
  };
}
