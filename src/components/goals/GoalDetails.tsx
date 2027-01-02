"use client";
import {
  X,
  CalendarDays,
  Target,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";

import type { Goal } from "@/types/goal";
import { getGoalProgress } from "@/lib/goal-utils";

interface GoalDetailsProps {
  goal: Goal;
  onClose: () => void;
  onEdit: (goal: Goal) => void;
  onDelete: (goal: Goal) => void;
  onToggleMilestone: (goalId: number, milestoneId: number) => void;
}

export default function GoalDetails({
  goal,
  onClose,
  onEdit,
  onDelete,
  onToggleMilestone,
}: GoalDetailsProps) {
  const {
    completedCount,
    totalCount,
    progress,
    status,
  } = getGoalProgress(goal);

  const formattedDate = goal.targetDate
    ? new Date(`${goal.targetDate}T00:00:00`).toLocaleDateString(
        "en-US",
        {
          month: "long",
          day: "numeric",
          year: "numeric",
        },
      )
    : "No deadline set";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#343B35]/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="goal-details-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] shadow-xl"
      >
        {/* Header image */}
        <div
          className="relative h-52 bg-[#DCE8DF] bg-cover bg-center"
          style={
            goal.coverImage
              ? { backgroundImage: `url("${goal.coverImage}")` }
              : undefined
          }
        >
          {!goal.coverImage && (
            <div className="flex h-full items-center justify-center">
              <Target size={48} className="text-[#8AA693]" />
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close goal details"
            className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#343B35] transition hover:bg-white"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Goal information */}
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E2EEE5] px-3 py-1 text-xs font-medium text-[#477657]">
                {goal.category}
              </span>

              <span className="rounded-full bg-[#F0EFEA] px-3 py-1 text-xs font-medium text-[#777F78]">
                {status}
              </span>
            </div>

            <h2
              id="goal-details-title"
              className="text-2xl font-semibold text-[#343B35]"
            >
              {goal.title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#858B85]">
              {goal.description || "No description added yet."}
            </p>
          </div>

          {/* Progress */}
          <section className="rounded-2xl border border-[#E7E5DF] bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-[#343B35]">
                Overall Progress
              </h3>

              <span className="text-lg font-semibold text-[#71977C]">
                {progress}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2.5 overflow-hidden rounded-full bg-[#EEECE8]"
            >
              <div
                className="h-full rounded-full bg-[#71977C] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-xs text-[#858B85]">
              {completedCount} of {totalCount} milestones completed
            </p>
          </section>

          {/* Deadline */}
          <div className="flex items-center gap-3 rounded-xl bg-[#F7F5F0] p-4">
            <CalendarDays size={20} className="text-[#71977C]" />

            <div>
              <p className="text-xs text-[#858B85]">Target date</p>
              <p className="mt-1 text-sm font-medium text-[#343B35]">
                {formattedDate}
              </p>
            </div>
          </div>

          {/* Milestones */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-[#343B35]">
                Goal Milestones
              </h3>

              <span className="text-xs text-[#858B85]">
                {completedCount}/{totalCount} completed
              </span>
            </div>

            {totalCount === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D8DDD6] p-6 text-center">
                <Target
                  size={26}
                  className="mx-auto text-[#8AA693]"
                />
                <p className="mt-2 text-sm text-[#858B85]">
                  No milestones added to this goal yet.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {goal.milestones.map((milestone, index) => (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() =>
                      onToggleMilestone(goal.id, milestone.id)
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-[#E7E5DF] bg-white p-4 text-left transition hover:border-[#8AA693]"
                  >
                    {milestone.completed ? (
                      <CheckCircle2
                        size={20}
                        className="shrink-0 text-[#71977C]"
                      />
                    ) : (
                      <Circle
                        size={20}
                        className="shrink-0 text-[#B8BDB7]"
                      />
                    )}

                    <span
                      className={`text-sm ${
                        milestone.completed
                          ? "text-[#858B85] line-through"
                          : "text-[#343B35]"
                      }`}
                    >
                      {index + 1}. {milestone.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Actions */}
          <div className="flex flex-wrap justify-end gap-3 border-t border-[#E7E5DF] pt-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDelete(goal);
              }}
              className="flex items-center gap-2 rounded-xl border border-red-100 px-4 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
            >
              <Trash2 size={16} />
              Delete
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(goal);
              }}
              className="flex items-center gap-2 rounded-xl bg-[#71977C] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#5E8268]"
            >
              <Pencil size={16} />
              Edit Goal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
