namespace SmartBuJo.Application;

public sealed record CreateTaskRequest(
	Guid UserId,
	string Title,
	int EstimatedPomodoros,
	DateOnly? DueDate);

public sealed record UpdateTaskRequest(
	string Title,
	int EstimatedPomodoros,
	int CompletedPomodoros,
	string Status,
	DateOnly? DueDate);

public sealed record TaskResponse(
	Guid Id,
	Guid UserId,
	string Title,
	string Status,
	int EstimatedPomodoros,
	int CompletedPomodoros,
	DateOnly? DueDate);
