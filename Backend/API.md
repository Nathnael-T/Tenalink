# Backend API notes

HTTP controllers are organized by domain under `Backend/src/main/java/com/tenalink/`. The former gateway and service projects are not part of the active runtime. Refer to the controllers for current route definitions and authorization annotations; this file does not certify endpoint behavior or production readiness.

Provider access remains restricted where no valid patient relationship exists. Hospital isolation, consent enforcement, and cross-hospital access are not implemented. See [architecture](ARCHITECTURE.md) and [implementation status](../docs/IMPLEMENTATION_STATUS.md).
