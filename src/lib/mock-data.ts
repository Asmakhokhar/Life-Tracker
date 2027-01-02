
import type { Activity } from "@/types/activity";

export const initialActivities: Activity[] = [
  {
    id: 1,
    title: "Daily Namaz",
    completed: false,
    subtasks: [
      { id: 1, title: "Fajr", completed: true },
      { id: 2, title: "Zuhr", completed: true },
      { id: 3, title: "Asr", completed: true },
      { id: 4, title: "Maghrib", completed: true },
      { id: 5, title: "Isha", completed: false },
    ],
  },
  {
    id: 2,
    title: "Reading List",
    completed: false,
    subtasks: [
      { id: 1, title: "Book One", completed: true },
      { id: 2, title: "Book Two", completed: true },
      { id: 3, title: "Book Three", completed: false },
    ],
  },
];
