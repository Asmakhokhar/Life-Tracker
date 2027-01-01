import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { activitySchema } from "@/schemas/activity.schema";
import type { Activity, ActivityFormData } from "@/types/activity";

interface UseActivityFormProps {
  activity?: Activity;
  onSubmit: (data: ActivityFormData) => void;
}

export function useActivityForm({ activity, onSubmit }: UseActivityFormProps) {
  const form = useForm<ActivityFormData>({
    resolver: zodResolver(activitySchema),
    defaultValues: {
      title: activity?.title ?? "",
      subtasks:
        activity?.subtasks.map((subtask) => ({
          subtaskId: subtask.id,
          title: subtask.title,
        })) ?? [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "subtasks",
  });

  const handleSubmit = form.handleSubmit((data) => {
    const validSubtasks = data.subtasks.filter(
      (subtask) => subtask.title.length > 0,
    );

    onSubmit({
      ...data,
      subtasks: validSubtasks,
    });
  });

  return {
    form,
    fields,
    addSubtask: () => append({ title: "" }),
    removeSubtask: remove,
    handleSubmit,
  };
}
