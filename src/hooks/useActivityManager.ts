
import { useState } from "react";
import { useActivityStore } from "@/store/useActivityStore";
import type { Activity, ActivityFormData } from "@/types/activity";

export function useActivityManager() {
  const createActivity = useActivityStore((state) => state.createActivity);
  const updateActivity = useActivityStore((state) => state.updateActivity);
  const deleteActivity = useActivityStore((state) => state.deleteActivity);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >();

  const [activityToDelete, setActivityToDelete] =
    useState<Activity | null>(null);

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

  const handleDelete = () => {
    if (!activityToDelete) return;

    deleteActivity(activityToDelete.id);
    setActivityToDelete(null);
  };

  return {
    isDialogOpen,
    selectedActivity,
    activityToDelete,
    handleCreate,
    handleEdit,
    handleClose,
    handleSubmit,
    handleDelete,
    setActivityToDelete,
  };
}
