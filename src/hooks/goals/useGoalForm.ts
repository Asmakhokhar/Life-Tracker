import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { goalSchema } from "@/schemas/goal.schema";
import type { Goal, GoalFormData } from "@/types/goal";

interface UseGoalFormProps {
  goal?: Goal;
  onSubmit: (data: GoalFormData) => void;
}

export function useGoalForm({ goal, onSubmit }: UseGoalFormProps) {
  const form = useForm<GoalFormData>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      title: goal?.title ?? "",
      description: goal?.description ?? "",
      category: goal?.category ?? "Personal",
      targetDate: goal?.targetDate ?? "",
      coverImage: goal?.coverImage ?? null,
      milestones:
        goal?.milestones.map((milestone) => ({
          id: milestone.id,
          title: milestone.title,
        })) ?? [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "milestones",
  });

  const handleSubmit = form.handleSubmit((data) => {
    onSubmit(data);
  });

  return {
    form,
    fields,
    addMilestone: () => append({ title: "" }),
    removeMilestone: remove,
    handleSubmit,
  };
}
