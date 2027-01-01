"use client";
import { useState } from "react";
import { useActivityStore } from "@/store/useActivityStore";
import ActivityDialog from "@/components/activities/ActivityDialog";
import ActivityCard from "@/components/activities/ActivityCard";
import Button from "@/components/ui/Button";
import type { Activity, ActivityFormData } from "@/types/activity";
import Dialog from "../ui/Dialog";
import { ListTodo } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";

function TodayActivities() {
  const {
    activities,
    createActivity,
    updateActivity,
    toggleSubtask,
    toggleActivity,
    deleteActivity,
  } = useActivityStore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);
  const [activityToDelete, setActivityToDelete] = useState<Activity | null>(
    null,
  );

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
  const handleDeleteActivity = () => {
    if (!activityToDelete) return;

    deleteActivity(activityToDelete.id);
    setActivityToDelete(null);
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
        {activities.length === 0 ? (
          <EmptyState
            icon={<ListTodo size={26} />}
            title="No activities yet"
            description="Start organizing your day by adding your first activity."
            action={
              <Button onClick={handleOpenCreate}>
                Add Your First Activity
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onEdit={handleOpenEdit}
                onDelete={setActivityToDelete}
                onToggle={(subtaskId) => toggleSubtask(activity.id, subtaskId)}
                onToggleActivity={() => toggleActivity(activity.id)}
              />
            ))}
          </div>
        )}
      </div>

      <ActivityDialog
        open={isDialogOpen}
        activity={selectedActivity}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitActivity}
      />
      <Dialog
        open={!!activityToDelete}
        onClose={() => setActivityToDelete(null)}
        title="Delete Activity?"
        description={`Are you sure you want to delete "${activityToDelete?.title}"? This action cannot be undone.`}
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setActivityToDelete(null)}
          >
            Cancel
          </Button>

          <Button type="button" onClick={handleDeleteActivity}>
            Delete Activity
          </Button>
        </div>
      </Dialog>
    </section>
  );
}

export default TodayActivities;
