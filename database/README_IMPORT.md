# Legacy database recovery materials

The active application uses one canonical PostgreSQL schema, managed by Flyway from `Backend/tenalink-app/src/main/resources/db/monolith-migration`. The backend modules share this database. Their `src/main/resources/db/migration` histories describe the former separate-service databases and are retained as historical artifacts; the active app does not load them.

The SQL files in this directory are legacy data-import datasets for those former databases. They are not a migration into the monolith and do not establish that historical data has been transferred. Do not run them against the canonical TenaLink database or a production Supabase database: scripts truncate tables and assume their old schemas. Preserve them for controlled recovery or for designing a separately reviewed data migration.

For a fresh canonical database, provision PostgreSQL separately and start `tenalink-app` with its datasource environment variables. Flyway applies the canonical migrations at startup. Review and back up any database containing data before connecting the application.

The legacy dataset documents these hospital aliases, which the forward monolith migration maps to the string identifiers used by the hospital domain:

| Legacy event hospital UUID | Canonical hospital ID |
|---|---|
| `60000001-0001-4001-8001-000000000001` | `h1` |
| `60000001-0001-4001-8001-000000000002` | `h2` |
| `60000001-0001-4001-8001-000000000003` | `h3` |
| `60000001-0001-4001-8001-000000000004` | `h4` |
| `60000001-0001-4001-8001-000000000005` | `h5` |

Other legacy event hospital UUIDs are retained as text by the migration for later reconciliation. Foreign keys are added `NOT VALID` to preserve existing orphan references while enforcing constraints for new writes; validation requires a deliberate data cleanup.
