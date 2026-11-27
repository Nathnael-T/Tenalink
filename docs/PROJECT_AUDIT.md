# TenaLink Project Audit — Phase 1

**Audit date:** 2026-11-27  
**Scope:** Read-only inspection of repository documentation, source, configuration, SQL, and deployment files. No build, test suite, service, or database was run. Findings describe repository evidence, not a production deployment review.

## 1. Executive summary

TenaLink is a healthcare coordination application intended to serve patients, doctors, hospital administrators, and platform administrators. This dated audit predates the modular-monolith and direct-hosting changes; its historical findings are not a description of the current deployment.

The docs directory contains a detailed code-derived technical reference, but it is not a single authoritative product specification. It includes internal contradictions and material that appears to describe retired designs (care workflow service, endpoint inventory, ports, deployment). Feature statuses below are based on source/config evidence. UI code existing is not treated as proof that a workflow works.

**Reuse outlook:** preserve the domain service modules, migrations, API client/auth integration foundations, route trees, and reusable UI primitives after targeted validation. Repair high-risk security, persistence, and integration gaps before treating any clinical workflow as production-ready. Current evidence does not justify a full rewrite; it does justify reconstructing a verified product plan and validating seams before expanding features.

## 2. Original purpose and requirements

The docs describe a platform to reduce fragmented healthcare coordination by connecting a patient portal, doctor workspace, hospital administration, and platform-wide administration. The target roles and route families are documented in `docs/01-overview-and-stack.md` and implemented at the SPA route level in `Frontend/src/app/Router.jsx` and `Frontend/src/routes/`.

Documented capabilities include:

- Role-based sign-in and routing for patient, doctor/provider, hospital admin, and super admin.
- Patient profiles and medical history/timeline, including events, labs, documents, and prescriptions.
- Doctor patient lookup, clinical event creation, and prescription creation.
- Hospital discovery and administration.
- Audit log and system configuration screens.
- REST API through a gateway, Spring Boot services, PostgreSQL persistence, and Flyway migrations.

The docs state append-oriented medical records/audit, database-per-service, HTTP gateway access, and JWT. They do not define measurable performance, availability, recovery, accessibility, regulatory, or retention requirements. No authoritative signed-off product spec, acceptance criteria, or design system was found. `docs/notes2.txt` contains terse ideas (“improve doctor workflow with patent”, admin/super pages, KYC integration), not acceptance requirements. Treat workflow specifics and compliance as unresolved rather than inferred.

## 3. Architecture and technology

**Observed:** React 19/Vite SPA (`Frontend/src`); React Router route modules; context-based auth and language providers; Axios API wrappers; Java 21/Spring Boot 3.4.5 Maven reactor (`Backend/pom.xml`); gateway plus six domain services; PostgreSQL/Flyway; seven SQL dump/import scripts..

**Historical note:** Earlier technical references contained conflicting service, database, and port descriptions. Those numbered references have since been superseded; use the root README and implementation status for current setup.

Backend modules are layered Controller/Service/Repository/Entity, rather than the onion architecture claimed by `Backend/ARCHITECTURE.md`. That file and `Backend/MICROSERVICES.md` describe modules/packages absent from this repository (e.g. `healthcare-common`, location, legacy monolith). Treat them as legacy guidance, not current architecture.

Frontend has role route modules, shared layout/navigation, feature folders and UI primitives, but also parallel `.jsx`/`.tsx` and duplicate-case primitive files (`Button.jsx`/`button.tsx`, `Input.jsx`/`input.tsx`, `sheet.jsx`/`sheet.tsx`, etc.). `Frontend/src/store/index.js` exists and Redux dependencies are declared, but global state appears primarily in React contexts/local component state; Redux usage and ownership need confirmation.

## 4. Structure overview

| Area | Responsibility / evidence |
|---|---|
| `Frontend/src/app`, `routes`, `pages` | SPA bootstrap, role routing, page-level workflows |
| `Frontend/src/api` | Axios client and endpoint wrappers |
| `Frontend/src/features` | Timeline, doctor, patient and audit UI/support code |
| `Frontend/src/components` | Layout/navigation, shared states, UI primitives |
| `Backend/gateway-service` | API gateway and CORS configuration |
| `Backend/auth-service` | Accounts, login/register, identity context, JWT code |
| `Backend/user-service` | Patient and doctor records |
| `Backend/medical-records-service` | Medical event persistence/API |
| `Backend/pharmacy-service` | Prescription persistence/API |
| `Backend/hospital-service` | Hospital directory persistence/API |
| `Backend/admin-service` | Audit logs and system configuration |
| `database` | Manual SQL import/seed scripts; distinct from Flyway migrations |
| `docs` | 18 technical docs, notes, and this audit |

## 5. Feature inventory

Status meanings: **Implemented but unverified** means code path exists but was not safely run or integration-tested. **Partial** means only some documented behavior exists or the UI/backend seam is incomplete. **Broken/risky** means source/config evidence identifies a direct failure or serious correctness/security issue. This audit does not certify any feature as fully working.

| Feature / expected behavior | Evidence and current assessment | Follow-up |
|---|---|---|
| Login and role portals | `AuthContext.jsx` calls login API, stores JWT and role in localStorage; `Router.jsx` guards four portal route trees. **Implemented but unverified.** Context lookup failure is caught and login continues with missing IDs. | Exercise each role against a seeded, isolated environment; confirm identity-context endpoint and redirects. |
| Registration | `RegisterPage.jsx` is documented as localStorage-only; backend registration exists in auth service but the UI does not use it. **Partial; not a real persisted registration flow.** | Decide intended signup/approval/KYC workflow and connect it end-to-end. |
| Patient profile/records | Patient pages and APIs exist; timeline feature has mock data/storage modules and several pages. Backend medical events persist via service/repository. **Partial / unverified integration.** | Trace each page’s actual API versus mock/local storage and verify patient scoping and document storage. |
| Doctor patient list/search | Doctor pages/components and mock patient/dashboard data exist; APIs expose patient/profile endpoints, but docs identify mock-backed workflow. **Partial.** | Establish authoritative patient query and doctor-to-patient access rules. |
| Doctor adds medical event | `AddMedicalEventPage.jsx`, event templates, `MedicalEventController` and service exist. **Implemented but unverified; persistence/validation/auth path needs confirmation.** | Verify DTO fields, template mapping, save API call, authorization and data round trip. |
| Doctor prescriptions | Create/list pages and pharmacy API/service exist. **Partial / unverified.** | Confirm frontend calls, identity mapping, required fields, status lifecycle, and access rules. |
| Prescription status/fulfillment | UI may show actions; docs/API note status endpoint discrepancies; inspect actual controller before relying on it. **Investigate.** | Compare page actions to `PrescriptionController` and add a documented lifecycle only after requirements clarified. |
| Hospital discovery | Hospital backend controller/service and patient/shared pages exist; docs report admin `/hospitals` uses static data while super-admin uses API. **Partial; different paths may show different records.** | Consolidate intended read/write behavior and verify specialty filters/pagination. |
| Hospital admin doctors/patients | Admin screens exist; docs indicate approval actions UI-only and platform-wide user visibility. **Partial; tenant/role boundaries unresolved.** | Define hospital ownership and test that one hospital cannot access another’s records. |
| Audit logs | Admin service controller/entity/migrations and admin/super-admin pages exist; mock audit fixture also exists. **Implemented but unverified; source attribution/security uncertain.** | Verify real page data, actor derived from validated principal, and tamper resistance. |
| System configuration | Admin service endpoints/entity and super-admin screen exist. **Implemented but unverified.** | Restrict secrets/sensitive keys, verify role authorization and update audit trail. |
| Maps / location | `MapPage.jsx` and Leaflet dependencies exist but map is not in route definitions; no location service module exists. **Missing from user workflow / investigate.** | Confirm whether map is in scope or leftover code. |
| Appointment/care workflow | Mentioned in README/docs and old SQL/API notes, but there is no matching Maven service/module or route-backed current workflow. **Missing/retired.** | Decide whether appointments are a requirement; remove from reconstructed plan if not. |

`docs/07-api-reference.md` describes 38 endpoints as controller-derived, while `Backend/API.md` lists `/auth/refresh`, `/auth/me`, and other routes that conflict with current controllers. The auth context calls `authApi.getMe()`, whose actual path must be reconciled with `ContextController`; do not rely on either legacy endpoint document without matching it to live route configuration.

## 6. Frontend consistency and functionality

**Observed causes, beyond individual style symptoms:**

- Multiple component generations coexist: duplicate primitives by casing/extension, Radix/shadcn-style components alongside custom controls, and JS/TS files in the same UI area. This invites drift and platform-specific case sensitivity issues.
- Role pages use distinct layout/header patterns (`DoctorPageHeader`, shared `PageHeader`, page-specific markup) and varied feature-local styling. `App.css` and `assets/styles/index.css` coexist with utility classes and component CSS. There is no clearly enforced design token/component usage contract.
- Mock fixtures/storage coexist with production API modules, making the visible behavior appear more complete than durable backend functionality. A number of pages are placeholders or static displays; the product boundary is unclear.
- Auth tokens are read from localStorage and attached globally. The client redirects on any 401, while context lookup failures are swallowed. This produces limited user-facing error detail and can leave a signed-in-looking session without required domain identity.
- Shared `LoadingScreen`, `EmptyState`, `ErrorAlert`, and skeleton components exist, but their consistent use across all data pages was not demonstrated. Per-page loading/error/empty patterns vary.

The audit did not launch a browser, so responsive behavior, keyboard navigation, screen reader semantics, visual alignment, and dead-click behavior are **not verified**. Static route inspection shows route fallbacks redirect to portal dashboards rather than a not-found page. Confirm links/actions against their handlers and API calls in a later controlled verification phase.

## 7. Functional and architectural problems

### Critical before any real/patient data use

1. **Authorization cannot be trusted from the frontend.** `ProtectedRoute` is only a client-side guard. Resource service `SecurityConfig` files need direct review; documented/current configuration indicates `permitAll()` in services and only auth-service parses JWT. A gateway or UI role check is not server-side access control. Verify every read/write endpoint and patient/tenant ownership before connecting real data.
2. **Development credentials/secrets require review before deployment.** Service configuration files may contain development defaults. Use unique credentials and store deployment secrets in the hosting platform secret manager.
3. **Medical data integrity boundaries are unclear.** IDs cross independent databases without foreign keys; app-level checks and authorization must enforce valid patient/doctor relationships. `event_data` is free text JSON, and no document storage/retention model is evident.

### Important


- User-service has both profile YAML and `application.properties`; docs report hardcoded credentials and `ddl-auto=update`, creating schema management ambiguity beside Flyway.
- Docs report JPA entity fields such as `createdAt` missing from Flyway DDL for patient/doctor. Migration/entity alignment should be reconciled before startup verification.
- Frontend registration, some admin decisions, patient/doctor fixtures and timelines have mock/local-storage paths. “Success” can be transient and may not survive a new browser/session or appear in the backend.
- The described endpoint contract and actual controller/gateway routes are inconsistent (notably refresh/me, care workflow and prescription status); API clients can target nonexistent or differently shaped operations.
- No test source files were found in listed source trees; no CI workflows appear in `.github`. Automated regression coverage and repeatable integration checks are absent or not evidenced.
- No server-side DTO Bean Validation was identified in docs; define validation at API boundaries, particularly IDs, clinical payloads and state transitions.

### Maintainability / optional after correctness

- Reduce duplicate UI primitives and styling conventions after product flows settle.
- Review unused frontend dependencies (Redux/table/PDF/QR/animation noted in docs), duplicated API client aliases, old migration/import assets, and unused pages.
- Split cross-database JDBC dependencies or document them explicitly; current service ownership is weakened by auth/pharmacy/medical-record service lookups into `user_db`.
- Add structured operational observability and deployment automation after target environment/ownership is known.

No performance measurements were taken. Potential concerns such as unbounded list endpoints, oversized timeline JSON, or synchronous cross-DB coupling require query and workload review rather than being presented as measured defects.

## 8. Security and data integrity

Evidence requiring priority investigation includes localStorage bearer token storage (`Frontend/src/api/apiClient.js`), client-only route role restrictions, service security configuration, CORS with credentials, hardcoded development DB credentials, and missing cross-database foreign keys. An XSS flaw could expose a localStorage token; this is a risk inference, not an observed exploit. Verify JWT signature/expiry/role/subject checks on every protected backend operation and enforce the caller’s patient/hospital scope in service logic.

Medical events and audit records should not accept actor identity from client-controlled fields. The code should establish the actor from validated security context and preserve immutable audit history. Regulatory obligations, consent, retention, encryption at rest/in transit, breach logging, backup recovery, and data residency are **unknown**; no compliance claim is supported by repository evidence.

## 9. Build, test, configuration, deployment status

- **Build/run:** Not executed. Running builds would generate artifacts and the request confines this phase to a read-only audit. No claim that the project builds or starts is made.
- **Tests:** No test files were present in the source inventory; `Backend/auth-service/auth_login_test.ps1` is a manual script, not automated suite evidence. No CI workflow was found under `.github`.
- **Dependency compatibility:** manifests and lockfiles exist; actual installed dependency graph/runtime compatibility was not checked. Root `package.json` declares OpenAI/Google SDKs that are not frontend package dependencies and appear unrelated to the web application. Versions in docs may be stale compared with lockfiles.
- **Environment:** Frontend reads `VITE_API_BASE_URL`; service YAML/profiles and gateway read datasource/JWT/CORS/upstream variables. Root docs and `docs/04-configuration.md` disagree about `.env` presence; no environment file values were emitted in this audit. Do not assume variables are complete or safe.
- **Database:** Flyway migrations are present for the six current backend service domains where persistence applies. `database/*.sql` are separate manual import scripts; `database/README_IMPORT.md` must be checked before use because scripts may truncate. Not run. Appointment/care-workflow SQL appears legacy relative to modules.
- **Deployment:** The current setup is documented for direct Spring Boot hosting and static frontend hosting. This audit did not verify a production host, monitoring, or backup procedure.

## 10. Preserve / disposition classification

### Keep (subject to normal validation)

- Domain-separated current modules and explicit Flyway history: `Backend/auth-service`, `user-service`, `medical-records-service`, `pharmacy-service`, `hospital-service`, `admin-service`.
- Controller/service/repository boundaries and domain DTO/entity structure where migration mappings are confirmed.
- Preserve the user-modified gateway YAML as a configuration artifact; gateway application code was subsequently removed.
- Frontend role-specific route trees, shared layout, API wrappers, common loading/error/empty components, and timeline/doctor component work as reusable foundations.
- SQL schemas/seeds as reference material only; verify and sanitize before any import.

### Repair

- Server-side authentication, role and record-level authorization throughout all resource services.
- Auth context retrieval and sign-in handling so identity failures do not silently create incomplete sessions.
- Persisted registration and all clinical/admin actions currently mock-backed or local-only.
- Entity/migration/schema alignment, API path and payload contract discrepancies, and service ports.
- Secret handling and safe local/deployment defaults; remove credentials from instructions and ensure production profiles are explicit.
- Patient/hospital data ownership checks and audit actor sourcing.

### Refactor (after requirements and repairs)

- Normalize UI primitives, layout patterns, typography/spacing tokens and styling strategy.
- Clarify state ownership (contexts vs local state vs Redux) and remove unused dependencies/files.
- Reduce direct cross-database JDBC coupling and define stable service contracts.
- Consolidate API documentation generated/checked against actual controllers and gateway routes.

### Replace

- Replace no entire subsystem solely on present evidence. Replace individual local/mock persistence paths with backend-backed flows once intended requirements are confirmed. Retire stale care-workflow architecture/docs if appointments are out of scope; otherwise implement against a newly approved requirement.

### Investigate

- Purpose of `MapPage`, `CheckoutPage`, KYC notes, and AI SDKs declared in root package manifest.
- Whether Redux/store, localStorage mocks and `timelineStorage` remain intended demos or unfinished product flows.
- Actual gateway config, which has a pre-existing working-tree modification at audit time; this audit did not change it.
- Current database/entity mismatch and the precise behavior of user-service `application.properties` vs profile YAML.
- Intended role hierarchy, hospital tenant model, patient consent, registration/approval, appointment scope and compliance requirements.

## 11. Risks and unanswered questions

1. Are any services deployed or connected to real patient data today? Which environment and who owns it?
2. What is the approved role/tenant access matrix, especially hospital admin scope and doctor-patient assignment?
3. Is registration public, invitation-only, admin-approved, or KYC-backed? Is Fayda ID a required regulated identity field?
4. Are appointments/care workflows in scope, or was that domain removed?
5. What are the source-of-truth API contracts and seed/demo accounts? README and SQL/docs disagree.
6. Which deployment target, production URLs, secret manager, database topology, backup/restore RPO/RTO, monitoring and CI pipeline are intended?
7. Which regulatory, privacy, retention, consent and data residency rules apply?
8. Is there a design reference or established accessibility/responsive standard for frontend consistency?
9. What do the existing uncommitted gateway changes mean? They were intentionally preserved and not interpreted as approved system behavior.

## 12. Recommended next steps (planning only)

1. Reconstruct a product requirements matrix from approved original documentation and obtain decisions for the unresolved questions above.
2. Build an endpoint-to-UI-to-service-to-schema traceability map, resolving stale docs against current code and identifying mock-only flows.
3. Prioritize a security/data-scope review before any real-data use; treat all clinical CRUD as untrusted until server-side authorization is demonstrated.
4. Reconcile service modules, gateway paths, ports, schemas/migrations and local/deploy manifests into one environment model.
5. In a later explicitly authorized verification phase, use an isolated local database and non-production fixtures to build/run and exercise end-to-end flows; do not use production credentials/data.
6. Only then create a phased implementation plan with acceptance criteria, test coverage and keep/repair/refactor decisions tied to the approved requirements.

---

**Evidence confidence:** High for repository structure and source/config presence; medium for inferred runtime behavior from static code; low/unknown for actual buildability, deployment, visual/responsive behavior, production controls, and product intent not written in requirements. This report is not a penetration test, clinical safety assessment, compliance audit, or runtime verification.
