import type { Subtask } from "@/types/activity";

interface SubtaskItemProps {
  subtask: Subtask;
  onToggle: (subtaskId: number) => void;
}

function SubtaskItem({ subtask, onToggle }: SubtaskItemProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        checked={subtask.completed}
        onChange={() => onToggle(subtask.id)}
        className="h-4 w-4 cursor-pointer accent-[#71977C] transition"
      />

      <span
        className={
          subtask.completed ? "text-[#858B85] line-through" : "text-[#343B35]"
        }
      >
        {subtask.title}
      </span>
    </label>
  );
}

export default SubtaskItem;
