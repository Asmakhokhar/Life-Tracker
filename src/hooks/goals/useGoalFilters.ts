import { useMemo, useState } from "react";
import { useGoalStore } from "@/store/goals/useGoalStore";
import { getGoalProgress } from "@/lib/goal-utils";
import type { GoalCategory, GoalStatus } from "@/types/goal";

type GoalStatusFilter = "All" | GoalStatus;
type GoalCategoryFilter = "All" | GoalCategory;

export function useGoalFilters() {
  const goals = useGoalStore((state) => state.goals);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<GoalStatusFilter>("All");
  const [categoryFilter, setCategoryFilter] =
    useState<GoalCategoryFilter>("All");

  const filteredGoals = useMemo(() => {
    return goals.filter((goal) => {
      const normalizedSearch = searchTerm.trim().toLowerCase();

      const matchesSearch =
        goal.title.toLowerCase().includes(normalizedSearch) ||
        goal.description.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All" ||
        getGoalProgress(goal).status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" ||
        goal.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [goals, searchTerm, statusFilter, categoryFilter]);

  return {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    filteredGoals,
  };
}
