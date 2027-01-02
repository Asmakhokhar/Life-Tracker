import type { z } from "zod";
import type { goalSchema } from "@/schemas/goal.schema";

export type GoalCategory =
  | "Personal"
  | "Career"
  | "Health"
  | "Learning"
  | "Finance"
  | "Other";

export type GoalStatus =
  | "Not Started"
  | "In Progress"
  | "Completed";

export type GoalFormData = z.infer<typeof goalSchema>;

export interface GoalMilestone {
  id: number;
  title: string;
  completed: boolean;
}

export interface Goal {
  id: number;
  title: string;
  description: string;
  category: GoalCategory;
  targetDate: string | null;
  coverImage: string | null;
  milestones: GoalMilestone[];
}
