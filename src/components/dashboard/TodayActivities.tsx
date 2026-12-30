"use client";
import { useState } from "react";
import { useActivityStore } from "@/store/useActivityStore";
import ActivityDialog from "@/components/activities/ActivityDialog";
import ActivityCard from "@/components/activities/ActivityCard";
import Button from "@/components/ui/Button";

function TodayActivities() {
  const {
    activities,
    createActivity,
    toggleSubtask,
    toggleActivity,
  } = useActivityStore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateActivity = (data: Parameters<typeof createActivity>[0]) => {
    createActivity(data);
    setIsDialogOpen(false);
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#343B35]">
            Today's Activities
          </h2>
          <p className="text-sm text-[#858B85]">
            Keep moving towards your daily goals.
          </p>
        </div>

        <Button onClick={() => setIsDialogOpen(true)}>
          Add Activity
        </Button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            onToggle={(subtaskId) =>
            toggleSubtask(activity.id, subtaskId)
            }
            onToggleActivity={() => toggleActivity(activity.id)}
          />
        ))}
      </div>

      <ActivityDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleCreateActivity}
      />
    </section>
  );
}

export default TodayActivities;