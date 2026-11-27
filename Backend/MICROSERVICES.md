# Backend module history

The former independently configured service projects have been consolidated into one Maven project. Their reusable Java code now lives in `Backend/src/main/java/com/tenalink/` as internal packages. There are no domain child Maven projects in the active build.

The gateway is outside `Backend/pom.xml`; its YAML file is preserved as an inactive, user-modified artifact. Historical service migrations are archived in `src/main/resources/db/legacy/` and are not loaded by the active Flyway configuration. See [architecture](ARCHITECTURE.md) and [root setup](../README.md).
