import type { ApiTask } from "../types/tasks";

export type UiTask = {
  id: string;
  symbol: "*" | "X" | ">" | "-";
  title: string;
  status: "pending" | "done" | "migrated" | "canceled";
};

export function mapTask(task: ApiTask): UiTask;
