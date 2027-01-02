import { create } from "zustand";
import type { Goal, GoalFormData } from "@/types/goal";

interface GoalStore {
  goals: Goal[];

  createGoal: (data: GoalFormData) => void;
  updateGoal: (id: number, data: GoalFormData) => void;
  deleteGoal: (id: number) => void;
  toggleMilestone: (goalId: number, milestoneId: number) => void;
}

export const useGoalStore = create<GoalStore>((set) => ({
  goals: [],

  createGoal: (data) =>
    set((state) => ({
      goals: [
        ...state.goals,
        {
          id: Date.now(),
          ...data,
          milestones: data.milestones.map((milestone, index) => ({
            id: index + 1,
            title: milestone.title,
            completed: false,
          })),
        },
      ],
    })),

  updateGoal: (id, data) =>
    set((state) => ({
      goals: state.goals.map((goal) => {
        if (goal.id !== id) return goal;

        return {
          ...goal,
          ...data,
          milestones: data.milestones.map((milestone, index) => {
            const existingMilestone = goal.milestones.find(
              (item) => item.id === milestone.id,
            );

            return {
              id: milestone.id ?? index + 1,
              title: milestone.title,
              completed: existingMilestone?.completed ?? false,
            };
          }),
        };
      }),
    })),

  deleteGoal: (id) =>
    set((state) => ({
      goals: state.goals.filter((goal) => goal.id !== id),
    })),

  toggleMilestone: (goalId, milestoneId) =>
    set((state) => ({
      goals: state.goals.map((goal) =>
        goal.id !== goalId
          ? goal
          : {
              ...goal,
              milestones: goal.milestones.map((milestone) =>
                milestone.id === milestoneId
                  ? { ...milestone, completed: !milestone.completed }
                  : milestone,
              ),
            },
      ),
    })),
}));
