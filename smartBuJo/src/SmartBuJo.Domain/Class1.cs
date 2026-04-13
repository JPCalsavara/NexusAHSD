namespace SmartBuJo.Domain;

public enum BuJoTaskStatus
{
	Pending = 0,
	Done = 1,
	Migrated = 2,
	Canceled = 3
}

public sealed class BuJoTask
{
	public Guid Id { get; set; }

	public Guid UserId { get; set; }

	public string Title { get; set; } = string.Empty;

	public BuJoTaskStatus Status { get; set; } = BuJoTaskStatus.Pending;

	public int EstimatedPomodoros { get; set; }

	public int CompletedPomodoros { get; set; }

	public DateOnly? DueDate { get; set; }
}
