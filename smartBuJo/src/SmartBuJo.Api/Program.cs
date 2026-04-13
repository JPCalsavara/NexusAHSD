using Microsoft.EntityFrameworkCore;
using SmartBuJo.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("MobileWeb", policy =>
        policy.WithOrigins("http://localhost:19006", "http://127.0.0.1:19006")
              .AllowAnyHeader()
              .AllowAnyMethod());
});
builder.Services.AddInfrastructure(builder.Configuration);

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<SmartBuJoDbContext>();
    if (dbContext.Database.IsRelational())
    {
        dbContext.Database.Migrate();
    }
    else
    {
        dbContext.Database.EnsureCreated();
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("MobileWeb");

app.MapGet("/health", () => Results.Ok(new { status = "ok" }))
.WithName("HealthCheck")
.WithOpenApi();

app.MapControllers();

app.Run();

public partial class Program { }
