using System.Net;
using System.Net.Http.Json;
using SmartBuJo.Application;

namespace SmartBuJo.Api.IntegrationTests;

public class TasksEndpointsIntegrationTests : IntegrationTestBase
{
    public TasksEndpointsIntegrationTests(CustomWebApplicationFactory factory) : base(factory)
    {
        ClearDatabase();
    }

    [Fact]
    public async Task Health_ShouldReturnOk()
    {
        var response = await Client.GetAsync("/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task CreateTask_ThenGetAll_ShouldReturnCreatedTask()
    {
        var createPayload = new CreateTaskRequest(
            Guid.Parse("6f3ce2cc-7d35-4dc8-bf29-0f9fd1530852"),
            "Tarefa integração",
            1,
            null);

        var createResponse = await Client.PostAsJsonAsync("/api/tasks", createPayload);
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var listResponse = await Client.GetAsync("/api/tasks");
        Assert.Equal(HttpStatusCode.OK, listResponse.StatusCode);

        var items = await listResponse.Content.ReadFromJsonAsync<List<TaskResponse>>();
        Assert.NotNull(items);
        Assert.Contains(items!, x => x.Title == "Tarefa integração" && x.Status == "Pending");
    }
}