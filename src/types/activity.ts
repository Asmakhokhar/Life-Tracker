import type { z } from "zod";
import type { activitySchema } from "@/schemas/activity.schema";

export type ActivityFormData = z.infer<typeof activitySchema>;

export interface Subtask {
  id: number;
  title: string;
  completed: boolean;
}

export interface Activity {
  id: number;
  title: string;
  completed: boolean;
  subtasks: Subtask[];
}

export type ActivityStatus =
  | "Completed"
  | "Partially Completed"
  | "Pending";

export interface SubtaskField {
  id: string;
  title: string;
}