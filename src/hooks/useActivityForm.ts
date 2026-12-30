import { useEffect, useRef } from "react";
import {
  useFieldArray,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { activitySchema } from "@/schemas/activity.schema";
import type { ActivityFormData } from "@/types/activity";

interface UseActivityFormProps {
  onSubmit: (data: ActivityFormData) => void;
}

export function useActivityForm({
  onSubmit,
}: UseActivityFormProps) {
  const initialized = useRef(false);

  const form = useForm<ActivityFormData>({
    resolver: zodResolver(activitySchema),
    defaultValues: {
      title: "",
      subtasks: [],
    },
  });

  const {
    fields,
    append,
    remove,
  } = useFieldArray({
    control: form.control,
    name: "subtasks",
  });

  useEffect(() => {
    if (initialized.current) return;

    initialized.current = true;
    append({ title: "" });
  }, [append]);

  const handleSubmit = form.handleSubmit((data) => {
    const validSubtasks = data.subtasks.filter(
      (subtask) => subtask.title.length > 0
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