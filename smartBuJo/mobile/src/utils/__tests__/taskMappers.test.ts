import type { ApiTask } from "../../types/tasks";
import { mapTask } from "../taskMappers.js";

describe("task mapper", () => {
  it("maps Done status to X symbol", () => {
    const input: ApiTask = {
      id: "1",
      userId: "user",
      title: "Finalizar sprint",
      status: "Done",
      estimatedPomodoros: 2,
      completedPomodoros: 2,
      dueDate: null,
    };

    const result = mapTask(input);

    expect(result.status).toBe("done");
    expect(result.symbol).toBe("X");
  });

  it("maps Pending status to star symbol", () => {
    const input: ApiTask = {
      id: "2",
      userId: "user",
      title: "Nova tarefa",
      status: "Pending",
      estimatedPomodoros: 1,
      completedPomodoros: 0,
      dueDate: null,
    };

    const result = mapTask(input);

    expect(result.status).toBe("pending");
    expect(result.symbol).toBe("*");
  });
});
