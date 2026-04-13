using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartBuJo.Api.Controllers;
using SmartBuJo.Application;
using SmartBuJo.Domain;
using SmartBuJo.Infrastructure;

namespace SmartBuJo.Backend.UnitTests;

public class TasksControllerUnitTests
{
    [Fact]
    public async Task GetById_WhenTaskDoesNotExist_ReturnsNotFound()
    {
        await using var db = CreateContext();
        var controller = new TasksController(db);

        var result = await controller.GetById(Guid.NewGuid(), CancellationToken.None);

        Assert.IsType<NotFoundResult>(result.Result);
    }

    [Fact]
    public async Task Create_WhenPayloadIsValid_ReturnsCreatedWithPendingStatus()
    {
        await using var db = CreateContext();
        var controller = new TasksController(db);

        var request = new CreateTaskRequest(
            Guid.NewGuid(),
            "Criar tarefa de teste",
            2,
            null);

        var result = await controller.Create(request, CancellationToken.None);

        var created = Assert.IsType<CreatedAtActionResult>(result.Result);
        var body = Assert.IsType<TaskResponse>(created.Value);
        Assert.Equal("Pending", body.Status);
        Assert.Equal("Criar tarefa de teste", body.Title);
    }

    [Fact]
    public async Task Update_WhenStatusIsInvalid_ReturnsBadRequest()
    {
        await using var db = CreateContext();

        var item = new BuJoTask
        {
            Id = Guid.NewGuid(),
            UserId = Guid.NewGuid(),
            Title = "Tarefa",
            Status = BuJoTaskStatus.Pending,
            EstimatedPomodoros = 1,
            CompletedPomodoros = 0
        };
        db.Tasks.Add(item);
        await db.SaveChangesAsync();

        var controller = new TasksController(db);
        var request = new UpdateTaskRequest("Atualizada", 1, 0, "INVALID", null);

        var result = await controller.Update(item.Id, request, CancellationToken.None);

        Assert.IsType<BadRequestObjectResult>(result.Result);
    }

    private static SmartBuJoDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<SmartBuJoDbContext>()
            .UseInMemoryDatabase($"unit-tests-{Guid.NewGuid()}")
            .Options;

        return new SmartBuJoDbContext(options);
    }
}