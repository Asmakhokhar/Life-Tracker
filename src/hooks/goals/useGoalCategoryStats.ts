
import { useMemo } from "react";
import { useGoalStore } from "@/store/goals/useGoalStore";
import type { GoalCategory } from "@/types/goal";

const categories: GoalCategory[] = [
  "Personal",
  "Career",
  "Health",
  "Learning",
  "Finance",
  "Other",
];

export function useGoalCategoryStats() {
  const goals = useGoalStore((state) => state.goals);

  return useMemo(() => {
    return categories.map((category) => {
      const count = goals.filter(
        (goal) => goal.category === category
      ).length;

      const percentage =
        goals.length > 0
          ? Math.round((count / goals.length) * 100)
          : 0;

      return {
        category,
        count,
        percentage,
      };
    });
  }, [goals]);
}
