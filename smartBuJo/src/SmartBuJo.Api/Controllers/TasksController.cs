using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartBuJo.Application;
using SmartBuJo.Domain;
using SmartBuJo.Infrastructure;

namespace SmartBuJo.Api.Controllers;

[ApiController]
[Route("api/tasks")]
public sealed class TasksController(SmartBuJoDbContext dbContext) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<TaskResponse>>> GetAll(CancellationToken ct)
    {
        var items = await dbContext.Tasks
            .AsNoTracking()
            .OrderBy(x => x.DueDate)
            .ThenBy(x => x.Title)
            .Select(x => new TaskResponse(
                x.Id,
                x.UserId,
                x.Title,
                x.Status.ToString(),
                x.EstimatedPomodoros,
                x.CompletedPomodoros,
                x.DueDate))
            .ToListAsync(ct);

        return Ok(items);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<TaskResponse>> GetById(Guid id, CancellationToken ct)
    {
        var item = await dbContext.Tasks.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, ct);
        if (item is null)
        {
            return NotFound();
        }

        return Ok(new TaskResponse(
            item.Id,
            item.UserId,
            item.Title,
            item.Status.ToString(),
            item.EstimatedPomodoros,
            item.CompletedPomodoros,
            item.DueDate));
    }

    [HttpPost]
    public async Task<ActionResult<TaskResponse>> Create([FromBody] CreateTaskRequest request, CancellationToken ct)
    {
        var item = new BuJoTask
        {
            Id = Guid.NewGuid(),
            UserId = request.UserId,
            Title = request.Title.Trim(),
            EstimatedPomodoros = request.EstimatedPomodoros,
            CompletedPomodoros = 0,
            Status = BuJoTaskStatus.Pending,
            DueDate = request.DueDate
        };

        dbContext.Tasks.Add(item);
        await dbContext.SaveChangesAsync(ct);

        var response = new TaskResponse(
            item.Id,
            item.UserId,
            item.Title,
            item.Status.ToString(),
            item.EstimatedPomodoros,
            item.CompletedPomodoros,
            item.DueDate);

        return CreatedAtAction(nameof(GetById), new { id = item.Id }, response);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<TaskResponse>> Update(Guid id, [FromBody] UpdateTaskRequest request, CancellationToken ct)
    {
        var item = await dbContext.Tasks.FirstOrDefaultAsync(x => x.Id == id, ct);
        if (item is null)
        {
            return NotFound();
        }

        if (!Enum.TryParse<BuJoTaskStatus>(request.Status, ignoreCase: true, out var status))
        {
            return BadRequest("Invalid task status.");
        }

        item.Title = request.Title.Trim();
        item.EstimatedPomodoros = request.EstimatedPomodoros;
        item.CompletedPomodoros = request.CompletedPomodoros;
        item.Status = status;
        item.DueDate = request.DueDate;

        await dbContext.SaveChangesAsync(ct);

        return Ok(new TaskResponse(
            item.Id,
            item.UserId,
            item.Title,
            item.Status.ToString(),
            item.EstimatedPomodoros,
            item.CompletedPomodoros,
            item.DueDate));
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        var item = await dbContext.Tasks.FirstOrDefaultAsync(x => x.Id == id, ct);
        if (item is null)
        {
            return NotFound();
        }

        dbContext.Tasks.Remove(item);
        await dbContext.SaveChangesAsync(ct);
        return NoContent();
    }
}