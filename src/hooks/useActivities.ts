import { useState } from "react";
import { initialActivities } from "@/lib/mock-data";
import type { Activity, ActivityFormData } from "@/types/activity";

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const createActivity = (data: ActivityFormData) => {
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

    setActivities((previousActivities) => [...previousActivities, newActivity]);
  };

  const toggleSubtask = (activityId: number, subtaskId: number) => {
    setActivities((previousActivities) =>
      previousActivities.map((activity) => {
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
    );
  };

  const toggleActivity = (activityId: number) => {
  setActivities((previousActivities) =>
    previousActivities.map((activity) =>
      activity.id === activityId && activity.subtasks.length === 0
        ? {
            ...activity,
            completed: !activity.completed,
          }
        : activity
    )
  );
};

  return {
    activities,
    createActivity,
    toggleSubtask,
    toggleActivity,
  };
}
