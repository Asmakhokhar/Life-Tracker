"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ActivityFormData, SubtaskField, } from "@/types/activity";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface ActivityFormProps {
  onSubmit: (data: ActivityFormData) => void;
  onCancel: () => void;
}

function ActivityForm({
  onSubmit,
  onCancel,
}: ActivityFormProps) {
  const [title, setTitle] = useState("");
  const [subtasks, setSubtasks] = useState<SubtaskField[]>([
    { id: "initial", title: "" },
  ]);
  const [error, setError] = useState("");

  const addSubtask = () => {
    setSubtasks((current) => [
      ...current,
      { id: crypto.randomUUID(), title: "" },
    ]);
  };

  const updateSubtask = (id: string, value: string) => {
    setSubtasks((current) =>
      current.map((subtask) =>
        subtask.id === id
          ? { ...subtask, title: value }
          : subtask
      )
    );
  };

  const removeSubtask = (id: string) => {
    setSubtasks((current) =>
      current.filter((subtask) => subtask.id !== id)
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Activity name is required.");
      return;
    }

    const validSubtasks = subtasks
      .map((subtask) => subtask.title.trim())
      .filter(Boolean);

    onSubmit({
      title: trimmedTitle,
      subtasks: validSubtasks,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Activity Name"
        placeholder="e.g. Reading Books"
        value={title}
        onChange={(event) => {
          setTitle(event.target.value);
          setError("");
        }}
        error={error}
        autoFocus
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

        {subtasks.map((subtask, index) => (
          <div key={subtask.id} className="flex items-center gap-2">
            <div className="flex-1">
              <Input
                placeholder={`Subtask ${index + 1}`}
                value={subtask.title}
                onChange={(event) =>
                  updateSubtask(subtask.id, event.target.value)
                }
              />
            </div>

            <button
              type="button"
              onClick={() => removeSubtask(subtask.id)}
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