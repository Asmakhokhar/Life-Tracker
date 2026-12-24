export interface Subtask {
  id: number;
  title: string;
  completed: boolean;
}

export interface Activity {
  id: number;
  title: string;
  subtasks: Subtask[];
}

export type ActivityStatus =
  | "Completed"
  | "Partially Completed"
  | "Pending";