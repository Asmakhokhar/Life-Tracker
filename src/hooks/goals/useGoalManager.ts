
import { useState } from "react";

import { useGoalStore } from "@/store/goals/useGoalStore";
import type { Goal, GoalFormData } from "@/types/goal";

export function useGoalManager() {
  const createGoal = useGoalStore((state) => state.createGoal);
  const updateGoal = useGoalStore((state) => state.updateGoal);
  const deleteGoal = useGoalStore((state) => state.deleteGoal);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | undefined>();

  const [goalToDelete, setGoalToDelete] = useState<Goal | null>(null);

  const handleCreate = () => {
    setSelectedGoal(undefined);
    setIsDialogOpen(true);
  };

  const handleEdit = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsDialogOpen(true);
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    setSelectedGoal(undefined);
  };

  const handleSubmit = (data: GoalFormData) => {
    if (selectedGoal) {
      updateGoal(selectedGoal.id, data);
    } else {
      createGoal(data);
    }

    handleClose();
  };

  const handleDelete = () => {
    if (!goalToDelete) return;

    deleteGoal(goalToDelete.id);
    setGoalToDelete(null);
  };

  return {
    isDialogOpen,
    selectedGoal,
    goalToDelete,
    handleCreate,
    handleEdit,
    handleClose,
    handleSubmit,
    handleDelete,
    setGoalToDelete,
  };
}
