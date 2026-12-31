"use client";
import Dialog from "@/components/ui/Dialog";
import ActivityForm from "./ActivityForm";
import type { ActivityFormData, Activity } from "@/types/activity";

interface ActivityDialogProps {
  open: boolean;
  activity?: Activity;
  onClose: () => void;
  onSubmit: (data: ActivityFormData) => void;
}

function ActivityDialog({
  open,
  activity,
  onClose,
  onSubmit,
}: ActivityDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={activity ? "Edit Activity" : "Create Activity"}
      description="Add an activity and break it into smaller subtasks."
    >
      {open && (
        <ActivityForm
          activity={activity}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      )}
    </Dialog>
  );
}

export default ActivityDialog;
