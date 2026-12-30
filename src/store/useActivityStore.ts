import { create } from "zustand";
import { initialActivities } from "@/lib/mock-data";

import type {
  Activity,
  ActivityFormData,
} from "@/types/activity";

interface ActivityStore {
  activities: Activity[];
  createActivity: (data: ActivityFormData) => void;
  toggleActivity: (activityId: number) => void;
  toggleSubtask: (
    activityId: number,
    subtaskId: number
  ) => void;

  updateActivity: (
  activityId: number,
  data: ActivityFormData
) => void;
}

export const useActivityStore = create<ActivityStore>((set) => ({
  activities: initialActivities,

  createActivity: (data) => {
    const newActivity: Activity = {
      id: Date.now(),
      title: data.title,
      completed: false,
      subtasks: data.subtasks.map((subtask, index) => ({
        id: index + 1,
        title: subtask.title,
        completed: false,
      })),
    };

    set((state) => ({
      activities: [...state.activities, newActivity],
    }));
  },
  updateActivity: (activityId, data) =>
  set((state) => ({
    activities: state.activities.map((activity) => {
      if (activity.id !== activityId) {
        return activity;
      }

      return {
        ...activity,
        title: data.title,
        subtasks: data.subtasks.map((subtask, index) => ({
          id: index + 1,
          title: subtask.title,
          completed: activity.subtasks[index]?.completed ?? false,
        })),
      };
    }),
  })),

  toggleActivity: (activityId) => {
    set((state) => ({
      activities: state.activities.map((activity) =>
        activity.id === activityId &&
        activity.subtasks.length === 0
          ? {
              ...activity,
              completed: !activity.completed,
            }
          : activity
      ),
    }));
  },

  toggleSubtask: (activityId, subtaskId) => {
    set((state) => ({
      activities: state.activities.map((activity) => {
        if (activity.id !== activityId) {
          return activity;
        }

        return {
          ...activity,
          subtasks: activity.subtasks.map((subtask) =>
            subtask.id === subtaskId
              ? {
                  ...subtask,
                  completed: !subtask.completed,
                }
              : subtask
          ),
        };
      }),
    }));
  },
}));