import { z } from "zod";
export const goalSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Goal title is required.")
    .max(100, "Goal title must be under 100 characters."),

  description: z
    .string()
    .trim()
    .max(500, "Description must be under 500 characters."),

  category: z.enum([
    "Personal",
    "Career",
    "Health",
    "Learning",
    "Finance",
    "Other",
  ]),

  targetDate: z.string(),

  coverImage: z.string().nullable(),

  milestones: z.array(
    z.object({
      id: z.number().optional(),
      title: z
        .string()
        .trim()
        .min(1, "Milestone title is required.")
        .max(100, "Milestone title must be under 100 characters."),
    }),
  ),
});
