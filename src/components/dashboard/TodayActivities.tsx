"use client";

import { useState } from "react";

import ActivityCard from "@/components/activities/ActivityCard";
import { initialActivities } from "@/lib/mock-data";
import type { Activity } from "@/types/activity";

function TodayActivities() {
  const [activities, setActivities] =
    useState<Activity[]>(initialActivities);

  const toggleSubtask = (
    activityId: number,
    subtaskId: number
  ) => {
    setActivities((currentActivities) =>
      currentActivities.map((activity) =>
        activity.id === activityId
          ? {
              ...activity,
              subtasks: activity.subtasks.map((subtask) =>
                subtask.id === subtaskId
                  ? {
                      ...subtask,
                      completed: !subtask.completed,
                    }
                  : subtask
              ),
            }
          : activity
      )
    );
  };

  return (
    <section className="mt-8 space-y-5">
      <h2 className="text-xl font-semibold text-[#343B35]">
        Today’s Activities
      </h2>

      {activities.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onToggle={(subtaskId) =>
            toggleSubtask(activity.id, subtaskId)
          }
        />
      ))}
    </section>
  );
}

export default TodayActivities;