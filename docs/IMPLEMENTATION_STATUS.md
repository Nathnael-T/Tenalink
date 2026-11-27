# Implementation status

**Updated:** 2026-11-27

## Current application

The backend is one Maven project at `Backend/pom.xml`, one Spring Boot application, and one deployable JAR. Its entry point is `Backend/src/main/java/com/tenalink/TenaLinkApplication.java`; domain code is grouped into internal packages under `Backend/src/main/java/com/tenalink/`. The former six domain Maven projects have been consolidated. Gateway code is outside the project; the user-modified `Backend/gateway-service/src/main/resources/application.yml` remains preserved as an inactive artifact. The frontend remains a React/Vite SPA under `Frontend/` and has not been refactored in this phase.

The current product scope is patient medical information access across participating hospitals. The application does not include map, AI, payment, or appointment features. Provider access to patient records and record creation are denied until a verified relationship/consent model exists. Hospital tenancy, cross-hospital integrations, identity matching, and consent management are not implemented and must not be treated as production-ready.

## Data and migrations

The application uses one PostgreSQL datasource. Flyway loads only `Backend/src/main/resources/db/migration`, which contains the canonical schema and forward migration. Historical service migrations are preserved under `Backend/src/main/resources/db/legacy/` and are outside Flyway's configured locations. No live database was accessed, and no existing service data is claimed as migrated.

Existing per-service databases are not merged automatically. The canonical schema is intended for a clean database. Before moving any existing deployment, inventory and back up each database, map records and ownership, then perform a separately reviewed data migration. Do not point the application at an existing service database without a migration plan.

## Verification

- Maven POM XML parsing and copied-source/migration hash comparisons were performed for the single-project consolidation.
- Full backend/frontend builds and tests are deferred until both phases are complete, as agreed.
- No application or database was started. Migration execution, JPA schema validation at runtime, and end-to-end authorization remain unverified.

See the [root README](../README.md) for local setup. Do not use real patient data in development.
