import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import App from "../App";

describe("App integration", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it("loads and renders tasks from backend API", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: "abc",
          userId: "6f3ce2cc-7d35-4dc8-bf29-0f9fd1530852",
          title: "Tarefa vinda da API",
          status: "Pending",
          estimatedPomodoros: 1,
          completedPomodoros: 0,
          dueDate: null,
        },
      ],
    });

    global.fetch = fetchMock as unknown as typeof fetch;

    render(<App />);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining("/api/tasks"),
      );
    });

    await waitFor(() => {
      expect(screen.queryByText("Carregando tarefas...")).toBeNull();
    });
  }, 15000);

  it("creates a task using the dialog", async () => {
    const fetchMock = jest
      .fn()
      .mockImplementationOnce(async () => ({
        ok: true,
        json: async () => [],
      }))
      .mockImplementationOnce(async () => ({
        ok: true,
        json: async () => ({
          id: "created-id",
          userId: "6f3ce2cc-7d35-4dc8-bf29-0f9fd1530852",
          title: "Nova tarefa via dialogo",
          status: "Pending",
          estimatedPomodoros: 1,
          completedPomodoros: 0,
          dueDate: null,
        }),
      }))
      .mockImplementationOnce(async () => ({
        ok: true,
        json: async () => [
          {
            id: "created-id",
            userId: "6f3ce2cc-7d35-4dc8-bf29-0f9fd1530852",
            title: "Nova tarefa via dialogo",
            status: "Pending",
            estimatedPomodoros: 1,
            completedPomodoros: 0,
            dueDate: null,
          },
        ],
      }));

    global.fetch = fetchMock as unknown as typeof fetch;

    render(<App />);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining("/api/tasks"),
      );
    });

    fireEvent.press(screen.getByText("Nova entrada"));
    fireEvent.changeText(
      screen.getByTestId("create-task-input"),
      "Nova tarefa via dialogo",
    );
    fireEvent.press(screen.getByText("Salvar"));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining("/api/tasks"),
        expect.objectContaining({ method: "POST" }),
      );
    });

    await waitFor(() => {
      expect(screen.getByText("Tarefa criada com sucesso.")).toBeTruthy();
    });
  }, 15000);
});
