# Backend architecture

The backend is one Maven project at `Backend/pom.xml`, one Spring Boot application, and one deployable JAR. The sole application entry point is `src/main/java/com/tenalink/TenaLinkApplication.java`.

Domain code is organized under `src/main/java/com/tenalink/`: `auth`, `user`, `medicalrecords`, `hospital`, `pharmacy`, and `admin`, with shared `config` and `security` packages. Flyway's active canonical schema is `src/main/resources/db/migration`; `application.yml` configures the one PostgreSQL datasource.

Historical service migrations are preserved under `src/main/resources/db/legacy/` and are not scanned by Flyway. The old service SQL import datasets remain under the repository's `database/` folder. Neither is an automatic data migration. The gateway folder is outside the backend Maven project and is not part of the runtime; its pre-existing YAML is retained.

See [root setup](../README.md), [API notes](API.md), and [implementation status](../docs/IMPLEMENTATION_STATUS.md).
