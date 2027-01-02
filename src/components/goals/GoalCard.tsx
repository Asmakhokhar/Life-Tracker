
"use client";

import {
  CalendarDays,
  Pencil,
  Target,
  Trash2,
} from "lucide-react";

import type { Goal } from "@/types/goal";
import { getGoalProgress } from "@/lib/goal-utils";

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (goal: Goal) => void;
  onToggleMilestone: (goalId: number, milestoneId: number) => void;
}

function GoalCard({
  goal,
  onEdit,
  onDelete,
  onToggleMilestone,
}: GoalCardProps) {
  const { completedCount, totalCount, progress, status } =
    getGoalProgress(goal);

  const formattedDate = goal.targetDate
    ? new Date(`${goal.targetDate}T00:00:00`).toLocaleDateString(
        "en-US",
        {
          month: "short",
          day: "numeric",
          year: "numeric",
        },
      )
    : "No deadline";

  return (
    <article className="overflow-hidden rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div
        className="relative h-44 bg-[#DCE8DF] bg-cover bg-center"
        style={
          goal.coverImage
            ? { backgroundImage: `url("${goal.coverImage}")` }
            : undefined
        }
      >
        {!goal.coverImage && (
          <div className="flex h-full items-center justify-center">
            <Target size={42} className="text-[#8AA693]" />
          </div>
        )}

        <div className="absolute right-3 top-3 flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(goal)}
            aria-label={`Edit ${goal.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#343B35] transition hover:bg-white"
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(goal)}
            aria-label={`Delete ${goal.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-red-500 transition hover:bg-white"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#DCE8DF] px-3 py-1 text-xs font-medium text-[#477657]">
            {goal.category}
          </span>

          <span className="text-xs font-medium text-[#858B85]">
            {status}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#343B35]">
            {goal.title}
          </h3>

          <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#858B85]">
            {goal.description || "No description added yet."}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-[#777F78]">
              Progress
            </span>

            <span className="text-sm font-semibold text-[#477657]">
              {progress}%
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-[#EEECE8]"
            role="progressbar"
            aria-label={`${goal.title} progress`}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#8AA693] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-[#858B85]">
            {completedCount} of {totalCount} milestones completed
          </p>
        </div>

        {totalCount > 0 && (
          <div className="space-y-2 border-t border-[#E7E5DF] pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#858B85]">
              Milestones
            </p>

            {goal.milestones.slice(0, 3).map((milestone) => (
              <label
                key={milestone.id}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={milestone.completed}
                  onChange={() =>
                    onToggleMilestone(goal.id, milestone.id)
                  }
                  className="h-4 w-4 cursor-pointer accent-[#71977C]"
                />

                <span
                  className={`text-sm ${
                    milestone.completed
                      ? "text-[#858B85] line-through"
                      : "text-[#343B35]"
                  }`}
                >
                  {milestone.title}
                </span>
              </label>
            ))}

            {totalCount > 3 && (
              <p className="text-xs text-[#858B85]">
                +{totalCount - 3} more milestones
              </p>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 border-t border-[#E7E5DF] pt-3 text-xs text-[#858B85]">
          <CalendarDays size={15} />
          <span>Target: {formattedDate}</span>
        </div>
      </div>
    </article>
  );
}

export default GoalCard;
