import SubtaskItem from "./SubtaskItem";
import { Pencil, Trash2 } from "lucide-react";
import type { Activity } from "@/types/activity";
import { getActivityProgress } from "@/lib/activity-utils";
import Checkbox from "../ui/Checkbox";

interface ActivityCardProps {
  activity: Activity;
  onToggle: (subtaskId: number) => void;
  onToggleActivity: () => void;
  onEdit: (activity: Activity) => void;
  onDelete: (activity: Activity) => void;
}

function ActivityCard({
  activity,
  onEdit,
  onToggle,
  onDelete,
  onToggleActivity,
}: ActivityCardProps) {
  const { completedCount, totalCount, progress, status } =
    getActivityProgress(activity);

  return (
    <div className="rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-medium text-[#343B35]">{activity.title}</h3>

        <div className="flex items-center gap-3">
          <span className="text-sm text-[#777F78]">
            {completedCount}/{totalCount}
          </span>

          <button
            type="button"
            onClick={() => onEdit(activity)}
            aria-label="Edit activity"
            title="Edit activity"
            className="rounded-lg p-2 text-[#858B85] transition hover:bg-[#DCE8DF] hover:text-[#343B35]"
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(activity)}
            aria-label="Delete activity"
            title="Delete activity"
            className="rounded-lg p-2 text-[#858B85] transition hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {activity.subtasks.length === 0 && (
        <Checkbox
          checked={activity.completed}
          onChange={onToggleActivity}
          label="Mark as completed"
        />
      )}

      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-[#EEECE8]"
        role="progressbar"
        aria-label={`${activity.title} progress`}
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {" "}
        <div
          className="h-full rounded-full bg-[#71977C] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-[#777F78]">
        {status} · {progress}%
      </p>

      <div className="mt-5 space-y-3">
        {activity.subtasks.map((subtask) => (
          <SubtaskItem key={subtask.id} subtask={subtask} onToggle={onToggle} />
        ))}
      </div>
    </div>
  );
}

export default ActivityCard;
