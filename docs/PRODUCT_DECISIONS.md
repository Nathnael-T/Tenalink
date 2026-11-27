# TenaLink product decisions

| Decision | Current direction | Status |
|---|---|---|
| Architecture | One Spring Boot modular monolith with existing domains as internal modules | Implemented as build/deployment structure |
| Product focus | Patient medical information access across participating hospitals | Confirmed; integrations remain incomplete |
| Maps, AI, payments, appointments | Excluded | Removed from active source/configuration |
| Provider access to patient records | Requires explicit relationship and consent | Denied until implemented |
| Existing database data | No automatic consolidation | Requires separately planned and backed-up migration |

See [implementation status](IMPLEMENTATION_STATUS.md).

