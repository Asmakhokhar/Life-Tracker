"use client";

import Dialog from "@/components/ui/Dialog";
import ActivityForm from "./ActivityForm";
import type { ActivityFormData } from "@/types/activity";

interface ActivityDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ActivityFormData) => void;
}

function ActivityDialog({
  open,
  onClose,
  onSubmit,
}: ActivityDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Create Activity"
      description="Add an activity and break it into smaller subtasks."
    >
      <ActivityForm
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </Dialog>
  );
}

export default ActivityDialog;