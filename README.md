# TenaLink

TenaLink is a healthcare information platform foundation for patients and authorized healthcare providers. Hospital connectivity, cross-institution patient matching, and consent policy are not implemented. Do not use this foundation with real patient data.

## Architecture

- `Backend/` is one Maven project and one Spring Boot deployable application. Domain code lives in internal Java packages under `Backend/src/main/java/com/tenalink/`.
- `Frontend/` is the React/Vite single-page application.
- PostgreSQL is a separately provisioned service. Flyway runs the monolith schema migration on application startup.

The stack uses Java 21, Spring Boot 3.4.5, Maven, PostgreSQL, React, and Vite. Existing per-service databases are not imported automatically. The monolith is intended to start against a clean database until a separately reviewed data migration is prepared.

## Requirements

- Java 21 JDK
- Maven 3.9 or later
- Node.js 20.19+ or 22.12+ and npm (Vite's supported runtime range)
- PostgreSQL 16 or a compatible managed PostgreSQL service

## Configure PostgreSQL and the backend

Provision a clean PostgreSQL database locally or through a managed provider. For local development, copy `Backend/.env.example` to `Backend/.env` and replace its placeholders. Spring Boot imports that file automatically when launched from either the repository root or `Backend/`; no manual PowerShell environment loading is needed. The real `.env` file is ignored by Git. If required datasource or JWT values are missing, startup fails with the missing property name.

The backend requires `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, and `JWT_SECRET`. Keep username and password out of the JDBC URL. For Supabase, copy the host, database, username, and connection mode from the Dashboard **Connect** dialog. Use the Session Pooler on IPv4-only networks or a direct connection when the backend host supports IPv6. The connection uses SSL by default. See [Supabase PostgreSQL connection options](https://supabase.com/docs/guides/database/connecting-to-postgres).

`CORS_ALLOWED_ORIGINS` defaults to the local Vite origin and should be set to the deployed frontend origin when hosted. Optional settings include `SERVER_PORT` and the datasource pool settings. `JWT_SECRET` must be a random value of at least 32 bytes for HS256 signing. Database credentials and JWT secrets belong only in the backend environment, never in Vite's `VITE_*` variables.

From the repository root, start the backend directly:

```powershell
mvn -f Backend/pom.xml spring-boot:run
```

On first startup, Flyway applies `Backend/src/main/resources/db/migration` to the configured database. This is the sole active schema history. Historical per-service Flyway histories in `Backend/src/main/resources/db/legacy/` and SQL datasets under `database/` are recovery artifacts only; they are not automatically combined or imported. Back up and review any non-empty database before pointing the application at it. See [legacy database recovery materials](database/README_IMPORT.md).

For a packaged backend deployment, build the executable JAR and launch it as a normal Java process under the hosting provider's process manager:

```powershell
mvn -f Backend/pom.xml clean package -DskipTests
java -jar Backend/target/tenalink-backend-0.0.1-SNAPSHOT.jar
```

Provide the same datasource, JWT, CORS, and port settings to that process through the host's environment or secret manager. PostgreSQL must be reachable from the backend host.

## Run the frontend

For local development, set `VITE_API_BASE_URL` to the backend origin and start Vite:

```powershell
$env:VITE_API_BASE_URL = "http://localhost:8080"
npm --prefix Frontend run dev -- --host 0.0.0.0
```

Open the URL printed by Vite, normally `http://localhost:5173`. The frontend appends `/api/v1` to `VITE_API_BASE_URL`; set the backend's `CORS_ALLOWED_ORIGINS` to the frontend's exact origin.

For a production frontend artifact, build with the public backend URL embedded at build time, then publish `Frontend/dist` using the static hosting service of your choice:

```powershell
$env:VITE_API_BASE_URL = "https://api.example.com"
npm --prefix Frontend run build
```

The backend must allow the deployed frontend origin through `CORS_ALLOWED_ORIGINS`. The browser connects directly to the backend URL; the backend connects to PostgreSQL using `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD`. No database is bundled with either application.

## Build and verification

```powershell
mvn -f Backend/pom.xml clean test
npm --prefix Frontend run lint
npm --prefix Frontend run build
```

The repository currently has no automated backend test sources. Provider access to patient records remains denied until an explicit authorization and consent relationship is implemented and tested. See [implementation status](docs/IMPLEMENTATION_STATUS.md) for current limits and data migration notes.
