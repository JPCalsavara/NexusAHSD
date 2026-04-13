export function mapTask(task) {
  switch (task.status) {
    case "Done":
      return { id: task.id, title: task.title, status: "done", symbol: "X" };
    case "Migrated":
      return {
        id: task.id,
        title: task.title,
        status: "migrated",
        symbol: ">",
      };
    case "Canceled":
      return {
        id: task.id,
        title: task.title,
        status: "canceled",
        symbol: "-",
      };
    default:
      return {
        id: task.id,
        title: task.title,
        status: "pending",
        symbol: "*",
      };
  }
}
