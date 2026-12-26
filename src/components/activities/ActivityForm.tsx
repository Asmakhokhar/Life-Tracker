"use client";

import { Plus, Trash2 } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useActivityForm } from "@/app/hooks/useActivityForm";
import type { ActivityFormData } from "@/types/activity";

interface ActivityFormProps {
  onSubmit: (data: ActivityFormData) => void;
  onCancel: () => void;
}

function ActivityForm({
  onSubmit,
  onCancel,
}: ActivityFormProps) {
  const {
    form,
    fields,
    addSubtask,
    removeSubtask,
    handleSubmit,
  } = useActivityForm({ onSubmit });

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Activity Name"
        placeholder="e.g. Reading Books"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-medium text-[#343B35]">
            Subtasks
          </h3>

          <p className="mt-1 text-xs text-[#858B85]">
            Add smaller steps to track your activity.
            Subtasks are optional.
          </p>
        </div>

        {fields.map((field, index) => (
          <div key={field.id} className="flex items-start gap-2">
            <Input
              placeholder={`Subtask ${index + 1}`}
              error={errors.subtasks?.[index]?.title?.message}
              {...register(`subtasks.${index}.title`)}
            />

            <button
              type="button"
              onClick={() => removeSubtask(index)}
              aria-label={`Remove subtask ${index + 1}`}
              className="rounded-lg p-3 text-[#858B85] transition hover:bg-red-50 hover:text-red-500"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={addSubtask}
        >
          <Plus size={16} />
          Add Subtask
        </Button>
      </div>

      <div className="flex justify-end gap-3 border-t border-[#E7E5DF] pt-5">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          Create Activity
        </Button>
      </div>
    </form>
  );
}

export default ActivityForm;