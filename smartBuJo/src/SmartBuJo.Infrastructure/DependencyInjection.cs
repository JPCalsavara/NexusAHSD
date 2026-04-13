using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace SmartBuJo.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = ResolveConnectionString(configuration);

        services.AddDbContext<SmartBuJoDbContext>(options =>
            options.UseNpgsql(connectionString));

        return services;
    }

    private static string ResolveConnectionString(IConfiguration configuration)
    {
        var fromConnectionStrings = configuration.GetConnectionString("DefaultConnection");
        if (!string.IsNullOrWhiteSpace(fromConnectionStrings))
        {
            return fromConnectionStrings;
        }

        var fromEnv = configuration["DATABASE_URL"];
        if (string.IsNullOrWhiteSpace(fromEnv))
        {
            throw new InvalidOperationException("Database connection is not configured. Set ConnectionStrings:DefaultConnection or DATABASE_URL.");
        }

        if (!Uri.TryCreate(fromEnv, UriKind.Absolute, out var uri) || string.IsNullOrWhiteSpace(uri.Host))
        {
            throw new InvalidOperationException("DATABASE_URL format is invalid.");
        }

        var userInfo = uri.UserInfo.Split(':', 2);
        if (userInfo.Length != 2)
        {
            throw new InvalidOperationException("DATABASE_URL must contain username and password.");
        }

        var database = uri.AbsolutePath.Trim('/');
        if (string.IsNullOrWhiteSpace(database))
        {
            throw new InvalidOperationException("DATABASE_URL must contain a database name.");
        }

        var port = uri.Port > 0 ? uri.Port : 5432;
        return $"Host={uri.Host};Port={port};Database={database};Username={userInfo[0]};Password={userInfo[1]}";
    }
}