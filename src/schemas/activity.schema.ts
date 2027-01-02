import { z } from "zod";

export const activitySchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Activity name is required.")
    .max(100, "Activity name must be under 100 characters."),

  subtasks: z.array(
    z.object({
      subtaskId: z.number().optional(),
      title: z
        .string()
        .trim()
        .min(1, "Subtask name cannot be empty.")
        .max(100, "Subtask must be under 100 characters."),
    }),
  ),
});
