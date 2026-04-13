FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY SmartBuJo.sln ./
COPY src/SmartBuJo.Api/SmartBuJo.Api.csproj src/SmartBuJo.Api/
COPY src/SmartBuJo.Application/SmartBuJo.Application.csproj src/SmartBuJo.Application/
COPY src/SmartBuJo.Domain/SmartBuJo.Domain.csproj src/SmartBuJo.Domain/
COPY src/SmartBuJo.Infrastructure/SmartBuJo.Infrastructure.csproj src/SmartBuJo.Infrastructure/
COPY tests/SmartBuJo.Backend.UnitTests/SmartBuJo.Backend.UnitTests.csproj tests/SmartBuJo.Backend.UnitTests/
COPY tests/SmartBuJo.Api.IntegrationTests/SmartBuJo.Api.IntegrationTests.csproj tests/SmartBuJo.Api.IntegrationTests/
RUN dotnet restore SmartBuJo.sln

COPY src ./src
RUN dotnet publish src/SmartBuJo.Api/SmartBuJo.Api.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish ./
EXPOSE 8080
ENTRYPOINT ["dotnet", "SmartBuJo.Api.dll"]
