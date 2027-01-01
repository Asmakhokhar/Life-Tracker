import { create } from "zustand";
import { initialActivities } from "@/lib/mock-data";

import type { Activity, ActivityFormData } from "@/types/activity";

interface ActivityStore {
  activities: Activity[];
  createActivity: (data: ActivityFormData) => void;
  toggleActivity: (activityId: number) => void;
  toggleSubtask: (activityId: number, subtaskId: number) => void;
  updateActivity: (activityId: number, data: ActivityFormData) => void;
  deleteActivity: (activityId: number) => void;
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
  deleteActivity: (activityId) =>
    set((state) => ({
      activities: state.activities.filter(
        (activity) => activity.id !== activityId,
      ),
    })),
  updateActivity: (activityId, data) =>
    set((state) => ({
      activities: state.activities.map((activity) => {
        if (activity.id !== activityId) {
          return activity;
        }

        let nextSubtaskId =
          Math.max(0, ...activity.subtasks.map((item) => item.id)) + 1;

        const updatedSubtasks = data.subtasks.map((subtask) => {
          const existingSubtask = activity.subtasks.find(
            (item) => item.id === subtask.subtaskId,
          );

          return {
            id: existingSubtask?.id ?? nextSubtaskId++,
            title: subtask.title,
            completed: existingSubtask?.completed ?? false,
          };
        });

        return {
          ...activity,
          title: data.title,
          subtasks: updatedSubtasks,
        };
      }),
    })),

  toggleActivity: (activityId) => {
    set((state) => ({
      activities: state.activities.map((activity) =>
        activity.id === activityId && activity.subtasks.length === 0
          ? {
              ...activity,
              completed: !activity.completed,
            }
          : activity,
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
              : subtask,
          ),
        };
      }),
    }));
  },
}));
