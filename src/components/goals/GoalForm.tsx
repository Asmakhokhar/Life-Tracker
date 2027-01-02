"use client";
import { Plus, Trash2, Target } from "lucide-react";
import type { Goal, GoalFormData } from "@/types/goal";
import { useGoalForm } from "@/hooks/goals/useGoalForm";

interface GoalFormProps {
  goal?: Goal;
  onSubmit: (data: GoalFormData) => void;
  onCancel: () => void;
}

const categories = [
  "Personal",
  "Career",
  "Health",
  "Learning",
  "Finance",
  "Other",
] as const;

function GoalForm({ goal, onSubmit, onCancel }: GoalFormProps) {
  const {
    form,
    fields,
    addMilestone,
    removeMilestone,
    handleSubmit,
  } = useGoalForm({ goal, onSubmit });

  const {
    register,
    formState: { errors },
  } = form;

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[#E7E5DF] bg-[#FCFBF8] px-4 py-3 text-sm text-[#343B35] outline-none transition focus:border-[#8AA693]";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Goal title */}
      <div>
        <label className="text-sm font-medium text-[#343B35]">
          Goal title *
        </label>
        <input
          {...register("title")}
          placeholder="e.g. Become a better developer"
          className={fieldClass}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-500">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="text-sm font-medium text-[#343B35]">
          Description
        </label>
        <textarea
          {...register("description")}
          rows={3}
          placeholder="Write a little about your goal..."
          className={`${fieldClass} resize-none`}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Category and date */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-[#343B35]">
            Category
          </label>
          <select {...register("category")} className={fieldClass}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-[#343B35]">
            Target date
          </label>
          <input
            type="date"
            {...register("targetDate")}
            className={fieldClass}
          />
        </div>
      </div>

      {/* Cover image */}
      <div>
        <label className="text-sm font-medium text-[#343B35]">
          Cover image URL
        </label>
        <input
          {...register("coverImage")}
          placeholder="https://example.com/image.jpg"
          className={fieldClass}
        />
        <p className="mt-1 text-xs text-[#858B85]">
          Optional. You can add a cover image link or leave it empty.
        </p>
      </div>

      {/* Milestones */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#343B35]">
              Goal milestones
            </h3>
            <p className="mt-1 text-xs text-[#858B85]">
              Break your goal into smaller steps.
            </p>
          </div>

          <button
            type="button"
            onClick={addMilestone}
            className="flex items-center gap-1.5 rounded-lg bg-[#E2EEE5] px-3 py-2 text-xs font-medium text-[#477657] transition hover:bg-[#DCE8DF]"
          >
            <Plus size={15} />
            Add step
          </button>
        </div>

        {fields.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#D8DDD6] py-6 text-center">
            <Target className="mx-auto text-[#8AA693]" size={24} />
            <p className="mt-2 text-xs text-[#858B85]">
              No milestones yet. Add your first step.
            </p>
          </div>
        )}

        {fields.map((field, index) => (
          <div key={field.id}>
            <div className="flex items-center gap-2">
              <input
                {...register(`milestones.${index}.title`)}
                placeholder={`Step ${index + 1}`}
                className={`${fieldClass} mt-0`}
              />

              <button
                type="button"
                onClick={() => removeMilestone(index)}
                aria-label={`Remove milestone ${index + 1}`}
                className="rounded-lg p-3 text-[#858B85] transition hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={17} />
              </button>
            </div>

            {errors.milestones?.[index]?.title && (
              <p className="mt-1 text-xs text-red-500">
                {errors.milestones[index]?.title?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-[#E7E5DF] pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[#E7E5DF] px-5 py-2.5 text-sm font-medium text-[#777F78] transition hover:bg-[#F7F5F0]"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-xl bg-[#71977C] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#5E8268]"
        >
          {goal ? "Save changes" : "Create goal"}
        </button>
      </div>
    </form>
  );
}

export default GoalForm;
