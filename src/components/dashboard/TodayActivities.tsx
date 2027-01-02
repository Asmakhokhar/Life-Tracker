"use client";
import { useActivityStore } from "@/store/useActivityStore";
import { useActivityManager } from "@/hooks/useActivityManager";
import ActivityDialog from "@/components/activities/ActivityDialog";
import ActivityCard from "@/components/activities/ActivityCard";
import Button from "@/components/ui/Button";
import Dialog from "@/components/ui/Dialog";
import EmptyState from "@/components/ui/EmptyState";

import { ListTodo } from "lucide-react";

function TodayActivities() {
  const activities = useActivityStore((state) => state.activities);
  const toggleSubtask = useActivityStore((state) => state.toggleSubtask);
  const toggleActivity = useActivityStore((state) => state.toggleActivity);

  const {
    isDialogOpen,
    selectedActivity,
    activityToDelete,
    handleCreate,
    handleEdit,
    handleClose,
    handleSubmit,
    handleDelete,
    setActivityToDelete,
  } = useActivityManager();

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

        <Button onClick={handleCreate}>Add Activity</Button>
      </div>

      <div className="space-y-4">
        {activities.length === 0 ? (
          <EmptyState
            icon={<ListTodo size={26} />}
            title="No activities yet"
            description="Start organizing your day by adding your first activity."
            action={
              <Button onClick={handleCreate}>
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
                onEdit={handleEdit}
                onDelete={setActivityToDelete}
                onToggle={(subtaskId) =>
                  toggleSubtask(activity.id, subtaskId)
                }
                onToggleActivity={() => toggleActivity(activity.id)}
              />
            ))}
          </div>
        )}
      </div>

      <ActivityDialog
        open={isDialogOpen}
        activity={selectedActivity}
        onClose={handleClose}
        onSubmit={handleSubmit}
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

          <Button type="button" onClick={handleDelete}>
            Delete Activity
          </Button>
        </div>
      </Dialog>
    </section>
  );
}

export default TodayActivities;
