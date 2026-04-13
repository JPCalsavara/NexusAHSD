export type ApiTask = {
  id: string;
  userId: string;
  title: string;
  status: "Pending" | "Done" | "Migrated" | "Canceled";
  estimatedPomodoros: number;
  completedPomodoros: number;
  dueDate: string | null;
};

export type CreateTaskPayload = {
  userId: string;
  title: string;
  estimatedPomodoros: number;
  dueDate: string | null;
};
