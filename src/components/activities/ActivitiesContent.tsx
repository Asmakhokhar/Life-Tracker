"use client";
import { ListTodo } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import EmptyState from "@/components/ui/EmptyState";
import ActivityCard from "./ActivityCard";
import { useActivityFilters } from "@/hooks/useActivityFilters";
import { useState } from "react";
import ActivityDialog from "./ActivityDialog";
import type { Activity, ActivityFormData } from "@/types/activity";
import { useActivityStore } from "@/store/useActivityStore";
import Dialog from "@/components/ui/Dialog";

function ActivitiesContent() {
  const {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filteredActivities,
  } = useActivityFilters();

  const createActivity = useActivityStore((state) => state.createActivity);
  const updateActivity = useActivityStore((state) => state.updateActivity);
  const toggleSubtask = useActivityStore((state) => state.toggleSubtask);
  const toggleActivity = useActivityStore((state) => state.toggleActivity);
  const deleteActivity = useActivityStore((state) => state.deleteActivity);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >();
  const [activityToDelete, setActivityToDelete] = useState<Activity | null>(
    null,
  );

  const handleDelete = () => {
    if (!activityToDelete) return;

    deleteActivity(activityToDelete.id);
    setActivityToDelete(null);
  };

  const handleCreate = () => {
    setSelectedActivity(undefined);
    setIsDialogOpen(true);
  };

  const handleEdit = (activity: Activity) => {
    setSelectedActivity(activity);
    setIsDialogOpen(true);
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    setSelectedActivity(undefined);
  };

  const handleSubmit = (data: ActivityFormData) => {
    if (selectedActivity) {
      updateActivity(selectedActivity.id, data);
    } else {
      createActivity(data);
    }

    handleClose();
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#343B35]">My Activities</h1>
        <p className="mt-1 text-sm text-[#858B85]">
          Organize, manage and track all your activities.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Input
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as typeof statusFilter)
            }
            className="rounded-xl border border-[#E7E5DF] bg-[#FCFBF8] px-4 py-3 text-sm text-[#343B35] outline-none focus:border-[#8AA693]"
          >
            <option value="All">All Activities</option>
            <option value="Completed">Completed</option>
            <option value="Partially Completed">Partially Completed</option>
            <option value="Pending">Pending</option>
          </select>

          <Button onClick={handleCreate}>Add Activity</Button>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-[#858B85]">
            Showing {filteredActivities.length} activities
          </p>

          {(searchTerm || statusFilter !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
              className="text-sm font-medium text-[#71977C] transition hover:text-[#343B35]"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filteredActivities.length === 0 ? (
        <EmptyState
          icon={<ListTodo size={26} />}
          title={
            searchTerm || statusFilter !== "All"
              ? "No matching activities"
              : "No activities yet"
          }
          description={
            searchTerm || statusFilter !== "All"
              ? "Try changing your search or status filter."
              : "Start organizing your day by adding your first activity."
          }
          action={
            searchTerm || statusFilter !== "All" ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("All");
                }}
              >
                Clear filters
              </Button>
            ) : (
              <Button onClick={handleCreate}>Add Your First Activity</Button>
            )
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onEdit={handleEdit}
              onDelete={setActivityToDelete}
              onToggle={(subtaskId) => toggleSubtask(activity.id, subtaskId)}
              onToggleActivity={() => toggleActivity(activity.id)}
            />
          ))}
        </div>
      )}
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

export default ActivitiesContent;
