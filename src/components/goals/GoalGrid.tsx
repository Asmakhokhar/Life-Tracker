import { Target } from "lucide-react";
import type { Goal } from "@/types/goal";
import GoalCard from "./GoalCard";
import EmptyState from "@/components/ui/EmptyState";

interface GoalGridProps {
  goals: Goal[];
  onView: (goal: Goal) => void;
  onEdit: (goal: Goal) => void;
  onDelete: (goal: Goal) => void;
  onToggleMilestone: (goalId: number, milestoneId: number) => void;
}

function GoalGrid({
  goals,
  onEdit,
  onDelete,
  onToggleMilestone,
  onView,
}: GoalGridProps) {
  if (goals.length === 0) {
    return (
      <EmptyState
        icon={<Target size={26} />}
        title="No goals found"
        description="Create your first goal and start making progress."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleMilestone={onToggleMilestone}
        />
      ))}
    </div>
  );
}

export default GoalGrid;
