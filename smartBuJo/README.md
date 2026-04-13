# Smart Bullet Journal

Projeto mobile-first inspirado no Bullet Journal físico, com foco em produtividade, estratégia de vida, memória de longo prazo e automação com IA.

## Stack pretendida

- React Native + Expo
- React Native Paper (Material components)
- .NET 8 Web API
- PostgreSQL
- Gemini 1.5 Pro ou Claude 3.5 Sonnet

## Estrutura inicial

- `.gitignore` para excluir artefatos locais
- `.env` para variáveis de ambiente locais
- `task_plan.md`, `findings.md`, `progress.md` para planejamento persistente

## Estrutura de código

- `src/SmartBuJo.Api` API ASP.NET Core
- `src/SmartBuJo.Application` camada de aplicação
- `src/SmartBuJo.Domain` entidades e regras de domínio
- `src/SmartBuJo.Infrastructure` EF Core, persistência e integrações
- `mobile/` app React Native com Expo

## Arquitetura

- Visão detalhada: `docs/architecture.md`
- Contextos principais:
  - Strategy (SWOT + OKRs)
  - Execution (Cascata + Tasks + Pomodoro)
  - Memory (Journal + Consolidated Memory)
  - Intelligence (Mentor IA + OCR)

## Roadmap Atual

- Fase 0: bootstrap de repositório (concluída)
- Fase 1: escopo e visão (concluída)
- Fase 2: arquitetura e domínio (concluída)
- Fase 3: em andamento (fundação backend + Postgres/EF + shell mobile)

## Como rodar

### Backend

```bash
dotnet build SmartBuJo.sln
dotnet run --project src/SmartBuJo.Api
```

Endpoint de verificação:

- `GET /health`

Endpoints iniciais:

- `GET /api/tasks`
- `GET /api/tasks/{id}`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `DELETE /api/tasks/{id}`

Migration inicial:

```bash
dotnet ef migrations add InitialCreate \
  --project src/SmartBuJo.Infrastructure/SmartBuJo.Infrastructure.csproj \
  --startup-project src/SmartBuJo.Api/SmartBuJo.Api.csproj \
  --output-dir Persistence/Migrations
```

### Mobile (Expo)

```bash
cd mobile
npm install
npm run android
# ou
npm run web
```

Configuracao de API no mobile:

- Por padrao no web: `http://localhost:8080`
- Por padrao no Android emulator: `http://10.0.2.2:8080`
- Para sobrescrever, use a variavel `EXPO_PUBLIC_API_URL`

Exemplo:

```bash
cd mobile
EXPO_PUBLIC_API_URL=http://localhost:8080 npm run web
```

## Docker Compose (Tudo junto)

Subir banco + API + app mobile web:

```bash
./scripts/run-all.sh up
```

Comandos úteis:

```bash
./scripts/run-all.sh status
./scripts/run-all.sh logs
./scripts/run-all.sh down
```

Endpoints/URLs esperadas:

- API: `http://localhost:8080/health`
- Mobile (web): `http://localhost:19006`
- PostgreSQL: `localhost:5432`

Notas Docker mobile:

- O container mobile usa `node:22-alpine` para atender os requisitos de engine do React Native.
- O Expo no container usa `--host lan` (o valor `0.0.0.0` nao e aceito pelo CLI).

## Testes

### Backend

Unitarios:

```bash
dotnet test tests/SmartBuJo.Backend.UnitTests/SmartBuJo.Backend.UnitTests.csproj
```

Integracao:

```bash
dotnet test tests/SmartBuJo.Api.IntegrationTests/SmartBuJo.Api.IntegrationTests.csproj
```

### Frontend (mobile)

```bash
cd mobile
npm test -- --runInBand
```
