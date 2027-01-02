"use client";
import { X, Target } from "lucide-react";
import type { Goal, GoalFormData } from "@/types/goal";
import GoalForm from "./GoalForm";

interface GoalDialogProps {
  isOpen: boolean;
  goal?: Goal;
  onClose: () => void;
  onSubmit: (data: GoalFormData) => void;
}

function GoalDialog({
  isOpen,
  goal,
  onClose,
  onSubmit,
}: GoalDialogProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#343B35]/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="goal-dialog-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] shadow-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E7E5DF] bg-[#FCFBF8] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2EEE5] text-[#71977C]">
              <Target size={21} />
            </div>

            <div>
              <h2
                id="goal-dialog-title"
                className="text-lg font-semibold text-[#343B35]"
              >
                {goal ? "Edit Goal" : "Create New Goal"}
              </h2>

              <p className="mt-0.5 text-xs text-[#858B85]">
                {goal
                  ? "Update your goal and its milestones."
                  : "Define your goal and plan your next steps."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#858B85] transition hover:bg-[#F7F5F0] hover:text-[#343B35]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-6">
          <GoalForm
            goal={goal}
            onSubmit={onSubmit}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export default GoalDialog;
