"use client";
import { useState } from "react";
import { useActivityStore } from "@/store/useActivityStore";
import ActivityDialog from "@/components/activities/ActivityDialog";
import ActivityCard from "@/components/activities/ActivityCard";
import Button from "@/components/ui/Button";
import type { Activity, ActivityFormData } from "@/types/activity";

function TodayActivities() {
  const {
    activities,
    createActivity,
    updateActivity,
    toggleSubtask,
    toggleActivity,
  } = useActivityStore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);

  const handleSubmitActivity = (data: ActivityFormData) => {
    if (selectedActivity) {
      updateActivity(selectedActivity.id, data);
    } else {
      createActivity(data);
    }

    handleCloseDialog();
  };

  const handleOpenCreate = () => {
    setSelectedActivity(undefined);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (activity: Activity) => {
    setSelectedActivity(activity);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedActivity(undefined);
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

        <Button onClick={handleOpenCreate}>Add Activity</Button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            onEdit={handleOpenEdit}
            onToggle={(subtaskId) => toggleSubtask(activity.id, subtaskId)}
            onToggleActivity={() => toggleActivity(activity.id)}
          />
        ))}
      </div>

      <ActivityDialog
        open={isDialogOpen}
        activity={selectedActivity}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitActivity}
      />
    </section>
  );
}

export default TodayActivities;
