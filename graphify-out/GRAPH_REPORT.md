# Graph Report - einvoice  (2026-12-05)

## Corpus Check
- 376 files · ~50,780 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 18, .proto 2, .graphify-bak 1)

## Summary
- 3116 nodes · 4883 edges · 229 communities (158 shown, 71 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57090287`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- targets
- targets
- targets
- serve
- prune-lockfile
- authorizer.service.ts
- compilerOptions
- zod
- Common Issues
- ERROR_CODE
- ci-poll-decide.mjs
- compilerOptions
- Next.js
- media.controller.ts
- Monitor CI Command
- Monitor CI Command
- targets
- nx.json
- user-access/src/app/app.module.ts
- AuthorizerService
- prune-lockfile
- invoice.repo.ts
- invoice.dto.ts
- bff-mobile/src/app/app.module.ts
- steps
- dependencies
- invoice.service.ts
- Nx Workspace Exploration
- compilerOptions
- lib/throttler.config.ts
- prune-lockfile
- Status Handling by Code
- Jest
- Refactor
- Examples
- Examples
- mongo.config.ts
- PERMISSION
- compilerOptions
- seed.js
- Nx NestJS API Template
- bff-mobile/tsconfig.json
- migrate-oxlint/SKILL.md
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- tsconfig.base.json
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- product.integration.spec.ts
- .generateInvoicePdf
- bff/tsconfig.json
- ProcessId
- invoice/src/app/modules/invoice/controllers/invoice.controller.ts
- prune-lockfile
- pdf-generator/tsconfig.json
- .claude/CLAUDE.md
- zod
- package.json
- media/tsconfig.json
- @nestjs/common
- Steps
- invoice/tsconfig.json
- mail.service.ts
- authorizer/src/app/app.module.ts
- @nestjs/common
- promtail-config.yaml
- product/tsconfig.json
- Development Guidelines
- compilerOptions
- Refinement Principles
- keycloak
- pgadmin
- product/src/app/app.module.ts
- mongodb
- Link Workspace Packages
- .oxlintrc.json
- .stripe
- Invoice
- invoice.service.ts
- user.service.ts
- pdf-generator/src/app/app.module.ts
- mail/tsconfig.json
- scrape_configs
- compilerOptions
- compilerOptions
- interfaces/project.json
- einvoice-e2e/project.json
- user-access/tsconfig.json
- Commands
- ci-state-update.mjs
- TURBOREPO.md
- Fix Orders
- configuration/project.json
- constants/project.json
- filters/project.json
- interceptors/project.json
- .create
- middlewares/project.json
- pipes/project.json
- schemas/project.json
- utils/project.json
- allowBuilds
- .generateInvoicePdf
- services
- postgres
- VITE.md
- Vite
- Vue-Specific
- decorators/project.json
- entities/project.json
- @nestjs/common
- TanStack Start (Vite-Based)
- React-Specific
- nx-run-tasks/SKILL.md
- @nx/jest
- scripts
- MetricsController
- React Router 7 (Vite-Based)
- pipes
- General Guidelines for working with Nx
- compilerOptions
- filters/tsconfig.json
- kafka-ui
- configurations
- env
- Redundant npm Scripts After Import
- constants
- authorizer.decorator.ts
- GRADLE.md
- nx-plugins/SKILL.md
- configuration/README.md
- decorators/README.md
- entities/README.md
- filters/README.md
- interceptors/README.md
- compilerOptions
- middlewares/README.md
- schemas/README.md
- utils/README.md
- guards/project.json
- compilerOptions
- USER
- INVOICE
- nestjs-validation.md
- database.md
- targets
- Run Tests
- interfaces/README.md
- kafka
- ProductController
- guards
- middlewares/tsconfig.json
- product/src/app/modules/product/product.module.ts
- verify-typecheck.md
- product.repo.ts
- ProductRepo
- redis
- redis-insight
- pdf-generator/src/app/modules/invoice/invoice.module.ts
- bff/webpack.config.js
- ref_path
- memory-graph.md
- prometheus
- copy-workspace-modules
- AllExceptionFilter
- @nx/node
- AppModule
- grafana
- observability/project.json
- devDependencies
- user.guard.ts
- product/project.json
- promtail
- loki
- saga-orchestration/project.json
- product/src/app/app.module.ts
- bff-mobile/webpack.config.js
- authorizer/tsconfig.json
- @nestjs/schematics@^12.0.10
- mail/webpack.config.js
- pdf-generator/webpack.config.js
- @nx/webpack
- prune-lockfile
- CreateProductTable1795442104441
- lint-staged
- saga-orchestration/README.md
- ts-node@10.9.2
- @nestjs/cache-manager
- @commitlint/cli@^21.2.4
- @nestjs/testing@^12.2.0
- @nx/nest@23.3.0
- @types/express@^5.0.6
- @types/jest@~30.0.0
- @types/jsonwebtoken@^9.0.10
- invoice/webpack.config.js
- webpack-cli@^7.2.3
- AUTHORIZER
- MEDIA
- PRODUCT
- SagaRepo
- observability/README.md
- pino-loki@^3.0.0
- tsconfig-paths@^4.2.0
- @types/ejs@^3.1.5
- webpack@^5.112.0
- webpack-dev-server@^6.1.0

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 99 edges
2. `TCP_SERVICES` - 39 edges
3. `@nestjs/microservices` - 38 edges
4. `@nestjs/config` - 35 edges
5. `zod` - 34 edges
6. `PERMISSION` - 27 edges
7. `ERROR_CODE` - 24 edges
8. `ProcessId` - 24 edges
9. `HTTP_MESSAGE` - 23 edges
10. `TcpSuccess()` - 23 edges

## Surprising Connections (you probably didn't know these)
- `Lưu ý` --references--> `StripeService`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/payment/services/stripe.service.ts
- `Vấn đề` --references--> `InvoicePdfService`  [INFERRED]
  FIX.md → apps/pdf-generator/src/app/modules/invoice/services/invoice-pdf.service.ts
- ``apps/invoice/src/app/modules/invoice/mappers/index.ts`` --references--> `createCheckoutSessionMapping()`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/invoice/mappers/index.ts
- `Vấn đề` --references--> `createCheckoutSessionMapping()`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/invoice/mappers/index.ts
- ``apps/invoice/src/app/modules/invoice/mappers/index.ts`` --references--> `invoiceRequestMapping()`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/invoice/mappers/index.ts

## Import Cycles
- None detected.

## Communities (229 total, 71 thin omitted)

### Community 0 - "targets"
Cohesion: 0.05
Nodes (41): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+33 more)

### Community 1 - "targets"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 2 - "targets"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 3 - "serve"
Cohesion: 0.29
Nodes (7): runBuildTargetDependencies, continuous, defaultConfiguration, dependsOn, executor, options, serve

### Community 4 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 5 - "authorizer.service.ts"
Cohesion: 0.05
Nodes (24): AuthorizerController, AuthorizerGrpcController, AuthorizerService, KeycloakHttpService, KEYCLOAK_CONFIG, KeycloakConfig, UserGrpcController, UserGuard (+16 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (34): compilerOptions, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, ignoreDeprecations, importHelpers, lib (+26 more)

### Community 7 - "zod"
Cohesion: 0.10
Nodes (23): InvoiceModule, allConfigs, configSchema, Env, getEnv, validateEnv, AppModule, allConfigs (+15 more)

### Community 8 - "Common Issues"
Cohesion: 0.07
Nodes (29): Application vs Library Detection, Common Issues, Dependency Version Conflicts, Directory Conventions, ESLint Config Handling, ESLint Version Pinning (Critical), Explicit Executor Path Fixups, Frontend tsconfig Base Settings (Critical) (+21 more)

### Community 9 - "ERROR_CODE"
Cohesion: 0.14
Nodes (14): ERROR_CODE, AUTH_INVALID_CREDENTIALS, AUTH_INVALID_TOKEN, AUTH_INVALID_TOKEN_STRUCTURE, AUTH_PERMISSION_DENIED, AUTH_TOKEN_INVALID_FORMAT, AUTH_TOKEN_REQUIRED, INVOICE_CAN_NOT_BE_SENT (+6 more)

### Community 10 - "ci-poll-decide.mjs"
Cohesion: 0.10
Nodes (25): args, backoff(), buildOutput(), categorizeTasks(), classify(), envRerunCount, expectedSha, formatMessage() (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 12 - "Next.js"
Cohesion: 0.07
Nodes (26): ESLint: Self-Contained `eslint-config-next`, Fix Order — Non-Nx Source (create-next-app), Fix Order — Nx Source (Subdirectory Import), Iteration Log, Mixed Next.js + Vite Coexistence, `next.config.js` Lint Warning, `next-env.d.ts`, Next.js (+18 more)

### Community 13 - "media.controller.ts"
Cohesion: 0.07
Nodes (21): AppModule, CloudinaryModule, CloudinaryService, MediaController, MediaModule, MediaService, allConfigs, configSchema (+13 more)

### Community 14 - "Monitor CI Command"
Cohesion: 0.08
Nodes (25): 2a. Spawn subagent (FETCH_STATUS), 2b. Run decision script, 2c. Process script output, Anti-Patterns, Architecture Overview, Configuration Defaults, Context, Default Behaviors by Status (+17 more)

### Community 15 - "Monitor CI Command"
Cohesion: 0.08
Nodes (25): 2a. Spawn subagent (FETCH_STATUS), 2b. Run decision script, 2c. Process script output, Anti-Patterns, Architecture Overview, Configuration Defaults, Context, Default Behaviors by Status (+17 more)

### Community 16 - "targets"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 17 - "nx.json"
Cohesion: 0.09
Nodes (24): analytics, cache, executor, inputs, options, namedInputs, default, production (+16 more)

### Community 18 - "user-access/src/app/app.module.ts"
Cohesion: 0.15
Nodes (9): AppModule, RoleModule, UserModule, allConfigs, configSchema, Env, getEnv, validateEnv (+1 more)

### Community 19 - "AuthorizerService"
Cohesion: 0.15
Nodes (10): getAccessToken(), TestUserCredentials, ROLE_ID, ADMINISTRATOR, LoginRequestDto, loginRequestSchema, LoginResponseDto, loginResponseSchema (+2 more)

### Community 20 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 21 - "invoice.repo.ts"
Cohesion: 0.11
Nodes (15): UserRepo, logger, MONGO_CLIENT, MONGO_DB, COLLECTIONS, INVOICE, ROLE, SAGA (+7 more)

### Community 22 - "invoice.dto.ts"
Cohesion: 0.14
Nodes (13): INVOICE_STATUS, CREATED, PAID, SENT, ClientRequestDto, clientRequestSchema, clientResponseSchema, createInvoiceRequestSchema (+5 more)

### Community 23 - "bff-mobile/src/app/app.module.ts"
Cohesion: 0.15
Nodes (16): AppModule, ProductModule, allConfigs, configSchema, Env, getEnv, validateEnv, allConfigs (+8 more)

### Community 24 - "steps"
Cohesion: 0.10
Nodes (20): jobs, main, runs-on, steps, name, on, pull_request, push (+12 more)

### Community 25 - "dependencies"
Cohesion: 0.05
Nodes (44): dependencies, cache-manager@^7.2.9, express@^5.3.0, @grpc/grpc-js@^1.14.7, @grpc/proto-loader@^0.8.1, ioredis@^6.0.0, kafkajs@^2.2.4, @keyv/redis@^6.1.0 (+36 more)

### Community 26 - "invoice.service.ts"
Cohesion: 0.26
Nodes (10): createCheckoutSessionMapping(), invoiceRequestMapping(), round2(), `apps/invoice/src/app/modules/invoice/mappers/index.ts`, `apps/pdf-generator/.../invoice-pdf.service.ts`, Chưa làm, FIX: invoice price mismatch (DB / PDF / Stripe), Lưu ý (+2 more)

### Community 27 - "Nx Workspace Exploration"
Cohesion: 0.10
Nodes (18): Affected Projects, Affected Projects, "Cannot find configuration for task X:target", Common Exploration Patterns, "How do I build/test/lint project X?", Listing Projects, Listing Projects, Nx Workspace Exploration (+10 more)

### Community 28 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 29 - "lib/throttler.config.ts"
Cohesion: 0.07
Nodes (26): HealthController, HealthService, configSchema, Env, getEnv, optionalPositiveInt, validateEnv, GRPC_CONFIG (+18 more)

### Community 30 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 31 - "Status Handling by Code"
Cohesion: 0.11
Nodes (18): Apply Locally + Enhance Flow, Apply via MCP, cipe_no_tasks, Commit Message Format, Detailed Status Handling & Fix Flows, environment_issue, Environment vs Code Failure Recognition, Fix Action Flows (+10 more)

### Community 32 - "Jest"
Cohesion: 0.11
Nodes (18): CI Atomization, Common Post-Import Issues, Core (always needed), Environment-specific, Fix Order, How `@nx/jest` Works, Jest, Jest Preset (+10 more)

### Community 33 - "Refactor"
Cohesion: 0.50
Nodes (3): Refactor, Rules, Workflow

### Community 34 - "Examples"
Cohesion: 0.11
Nodes (17): 1. Preserve Functionality, 2. Apply Project Standards, 3. Enhance Clarity, 4. Maintain Balance, 5. Focus Scope, After: Clear Steps, After: Clear Switch Statement, After: Direct Check (+9 more)

### Community 35 - "Examples"
Cohesion: 0.11
Nodes (17): 1. Preserve Functionality, 2. Apply Project Standards, 3. Enhance Clarity, 4. Maintain Balance, 5. Focus Scope, After: Clear Steps, After: Clear Switch Statement, After: Direct Check (+9 more)

### Community 36 - "mongo.config.ts"
Cohesion: 0.17
Nodes (7): RoleRepo, RoleService, ROLE, ACCOUNTANT, ADMINISTRATOR, toResponse(), Role

### Community 37 - "PERMISSION"
Cohesion: 0.07
Nodes (30): PERMISSION, INVOICE_CREATE, INVOICE_DELETE, INVOICE_GET_ALL, INVOICE_GET_BY_ID, INVOICE_SEND, INVOICE_UPDATE, PRODUCT_CREATE (+22 more)

### Community 38 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 39 - "seed.js"
Cohesion: 0.32
Nodes (6): bootstrap(), fs, mapData(), { MongoClient, ObjectId }, path, processFile()

### Community 40 - "Nx NestJS API Template"
Cohesion: 0.12
Nodes (16): Affected Commands, Build for production, Code Generation, 💬 Community, Dev server (hot reload), Install Nx Console, 🔗 Learn More, Lint (+8 more)

### Community 41 - "bff-mobile/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 42 - "migrate-oxlint/SKILL.md"
Cohesion: 0.12
Nodes (15): Check Unmigrated Rules, Common CLI Options, External ESLint Plugins, Key Options, Local Plugins, Overview, Plugin Mapping, References (+7 more)

### Community 43 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 44 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 45 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 46 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 47 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 48 - "tsconfig.base.json"
Cohesion: 0.20
Nodes (8): compilerOptions, esModuleInterop, extends, files, include, references, compileOnSave, exclude

### Community 49 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 50 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 51 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 52 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 55 - "bff/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 56 - "ProcessId"
Cohesion: 0.16
Nodes (5): InvoiceController, Permissions, UserData, UpdateInvoiceRequestDto, AuthorizedMetadataDto

### Community 57 - "invoice/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.14
Nodes (14): KeycloakController, InvoiceController, KEYCLOAK, CREATE_USER, PDF_GENERATOR, CREATE_INVOICE_PDF, TCP_REQUEST_MESSAGE, RequestParams (+6 more)

### Community 58 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 59 - "pdf-generator/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 61 - "zod"
Cohesion: 0.12
Nodes (17): baseEntityResponseSchema, createProductRequestSchema, MobileProductResponseDto, mobileProductResponseSchema, productResponseSchema, createUserRequestSchema, UserResponseDto, userResponseSchema (+9 more)

### Community 62 - "package.json"
Cohesion: 0.09
Nodes (22): jest-environment-node@~30.5.2, lint-staged@^17.6.0, nx@23.3.0, @nx/eslint-plugin@23.3.0, @nx/js@23.3.0, oxlint@^1.89.0, prettier@~3.9.10, @swc/core@^1.16.22 (+14 more)

### Community 63 - "media/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 64 - "@nestjs/common"
Cohesion: 0.12
Nodes (19): KeycloakModule, AuthorizerModule, InvoiceModule, ProductModule, UserModule, WebhookModule, PaymentModule, TcpProvider() (+11 more)

### Community 65 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Discover Available Generators, 2. Match Generator to User Request, 3. Get Generator Options, 4. Read Generator Source Code, 5. Examine Existing Patterns, 6. Dry-Run to Verify File Placement, 7. Run the Generator, 8. Modify Generated Code (If Needed) (+5 more)

### Community 66 - "invoice/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 67 - "mail.service.ts"
Cohesion: 0.08
Nodes (18): MailController, MailModule, MailService, TEMPLATE_DIR, MAIL_CONFIG, MailConfig, mailEnvSchema, QUEUE_CLIENTS (+10 more)

### Community 68 - "authorizer/src/app/app.module.ts"
Cohesion: 0.16
Nodes (10): AppModule, AuthorizerModule, allConfigs, configSchema, Env, getEnv, validateEnv, defineEnv() (+2 more)

### Community 69 - "@nestjs/common"
Cohesion: 0.22
Nodes (19): bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap() (+11 more)

### Community 70 - "promtail-config.yaml"
Cohesion: 0.12
Nodes (16): clients, url, host, refresh_interval, positions, filename, regex, source_labels (+8 more)

### Community 71 - "product/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 72 - "Development Guidelines"
Cohesion: 0.17
Nodes (10): 1. Terminal, 2. Code Quality, 3. Topic rules and skills, 4. Limitations, Core Features, Development Guidelines, graphify, Memory Management (MemoryGraph) (+2 more)

### Community 73 - "compilerOptions"
Cohesion: 0.25
Nodes (8): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types

### Community 74 - "Refinement Principles"
Cohesion: 0.18
Nodes (10): 1. Preserve Functionality, 2. Apply Project Standards, 3. Enhance Clarity, 4. Maintain Balance, 5. Focus Scope, Code Simplifier, Limitations, Refinement Principles (+2 more)

### Community 75 - "keycloak"
Cohesion: 0.18
Nodes (11): KEYCLOAK_ADMIN, KEYCLOAK_ADMIN_PASSWORD, command, container_name, environment, image, networks, ports (+3 more)

### Community 76 - "pgadmin"
Cohesion: 0.20
Nodes (10): PGADMIN_DEFAULT_EMAIL, PGADMIN_DEFAULT_PASSWORD, container_name, depends_on, environment, image, networks, ports (+2 more)

### Community 77 - "product/src/app/app.module.ts"
Cohesion: 0.19
Nodes (9): AppModule, allConfigs, configSchema, Env, validateEnv, TypeOrmEnv, typeOrmEnvSchema, TypeOrmProvider (+1 more)

### Community 78 - "mongodb"
Cohesion: 0.20
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, container_name, environment, image, networks, ports, restart (+2 more)

### Community 79 - "Link Workspace Packages"
Cohesion: 0.20
Nodes (9): bun, Detect Package Manager, Examples, Link Workspace Packages, Notes, npm, pnpm, Workflow (+1 more)

### Community 80 - ".oxlintrc.json"
Cohesion: 0.07
Nodes (21): extends, plugins, extends, plugins, extends, plugins, extends, plugins (+13 more)

### Community 81 - ".stripe"
Cohesion: 0.08
Nodes (8): WebhookController, StripeWebhookService, StripeService, STRIPE_CONFIG, StripeConfig, CreateCheckoutSessionRequest, stripe@^23.2.0, stripe

### Community 82 - "Invoice"
Cohesion: 0.12
Nodes (5): InvoiceRepo, InvoiceService, CreateInvoice, Invoice, UpdateInvoice

### Community 83 - "invoice.service.ts"
Cohesion: 0.17
Nodes (7): SendInvoiceSagaContext, SendInvoiceSagaSteps, QUEUE_SERVICES, MAIL_SERVICE, SendInvoiceTcpRequest, UpdateInvoiceTcpRequest, rxjs

### Community 84 - "user.service.ts"
Cohesion: 0.15
Nodes (5): UserController, createUserRequestMapping(), UserService, CreateUserRequestDto, CreateKeycloakUserTcpReq

### Community 85 - "pdf-generator/src/app/app.module.ts"
Cohesion: 0.29
Nodes (6): AppModule, allConfigs, configSchema, Env, getEnv, validateEnv

### Community 86 - "mail/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 87 - "scrape_configs"
Cohesion: 0.25
Nodes (7): global, scrape_interval, scrape_configs, job_name, metrics_path, static_configs, targets

### Community 88 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, module, moduleResolution, outDir, types, extends, include

### Community 89 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 91 - "interfaces/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 92 - "einvoice-e2e/project.json"
Cohesion: 0.15
Nodes (12): dependsOn, executor, options, outputs, implicitDependencies, name, jestConfig, passWithNoTests (+4 more)

### Community 93 - "user-access/tsconfig.json"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, extends, files, include, references

### Community 94 - "Commands"
Cohesion: 0.25
Nodes (7): CI Monitor Subagent, Commands, FETCH_HEAVY, FETCH_STATUS, FETCH_THROTTLE_INFO, Important, UPDATE_FIX

### Community 95 - "ci-state-update.mjs"
Cohesion: 0.50
Nodes (7): args, cycleCheck(), gate(), getArg(), getFlag(), output(), postAction()

### Community 96 - "TURBOREPO.md"
Cohesion: 0.25
Nodes (7): Check for Root Config Files First, General Cleanup, Key Pitfalls, Merging ESLint Config (Only When Root eslint.config Exists), Merging TypeScript Config (Only When Root tsconfig.base.json Exists), The Config-as-Package Pattern, Turborepo

### Community 97 - "Fix Orders"
Cohesion: 0.25
Nodes (8): Fix Orders, Multiple-Source Imports, Non-Nx Source (additional steps), Non-Nx Source: React Router 7, Non-Nx Source: TanStack Start, Nx Source, Quick Reference: React vs Vue, Quick Reference: Vite-Based React Frameworks

### Community 98 - "configuration/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 99 - "constants/project.json"
Cohesion: 0.18
Nodes (10): name, passWithNoTests, projectType, $schema, sourceRoot, tags, targets, lint (+2 more)

### Community 100 - "filters/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 101 - "interceptors/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 103 - "middlewares/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 104 - "pipes/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 105 - "schemas/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, // targets, lint

### Community 106 - "utils/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 107 - "allowBuilds"
Cohesion: 0.20
Nodes (9): allowBuilds, @nestjs/core, nx, @parcel/watcher, protobufjs, puppeteer, @scarf/scarf, unrs-resolver (+1 more)

### Community 109 - "services"
Cohesion: 0.29
Nodes (6): driver, name, name, networks, einvoice-nw, services

### Community 110 - "postgres"
Cohesion: 0.18
Nodes (11): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, networks, ports (+3 more)

### Community 111 - "VITE.md"
Cohesion: 0.29
Nodes (6): ESLint — Three-Tier Config, Iteration Log, Mixed React + Vue, Scenario 6: Multiple non-Nx React apps (CRA, Next.js, React Router 7, TanStack Start, Vite) → TS preset (PASS), tsconfig `jsx` — Per-Project Only, Typecheck — Auto-Detects Framework

### Community 112 - "Vite"
Cohesion: 0.29
Nodes (7): Dependency Version Conflicts, Missing TypeScript `types` (Non-Nx Sources), `noEmit` Fix: Vite-Specific Notes, @nx/vite Plugin Install Failure, `@nx/vite/plugin` Typecheck Target, Vite, Vite `resolve.alias` and `__dirname` (Non-Nx Sources)

### Community 113 - "Vue-Specific"
Cohesion: 0.29
Nodes (7): ESLint Plugin Installation Order (Critical), Vue Dependencies, Vue ESLint Config Pattern, `vue-shims.d.ts`, Vue-Specific, `vue-tsc` Auto-Detection, Vue TypeScript Configuration

### Community 114 - "decorators/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, // targets, lint

### Community 115 - "entities/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, // targets, lint

### Community 116 - "@nestjs/common"
Cohesion: 0.16
Nodes (12): ProductController, ThrottleGroup(), ProcessId, ProductResponseDto, ResponseDto, ResponseSchema, RequestSchema, TCPRequestDto (+4 more)

### Community 117 - "TanStack Start (Vite-Based)"
Cohesion: 0.33
Nodes (6): Generated and Build Directories, `paths` Aliases, TanStack Start (Vite-Based), Targets, tsconfig Notes, Uncommitted Source Repo

### Community 118 - "React-Specific"
Cohesion: 0.33
Nodes (6): React Dependencies, React ESLint Config, React-Specific, React TypeScript Configuration, React Version Conflicts, `@testing-library/jest-dom` with Vitest

### Community 119 - "nx-run-tasks/SKILL.md"
Cohesion: 0.33
Nodes (5): Run a single task, Run multiple tasks, Run tasks for affected projects, Understand which tasks can be run, Useful flags

### Community 120 - "@nx/jest"
Cohesion: 0.33
Nodes (4): jest@~30.5.2, @nx/jest@23.3.0, jest, @nx/jest

### Community 121 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, dev, dev-lite, lint, nx:reset, nx:run-many, prepare

### Community 123 - "React Router 7 (Vite-Based)"
Cohesion: 0.40
Nodes (5): Build Output, Generated Types Directory, React Router 7 (Vite-Based), Targets, tsconfig Notes

### Community 124 - "pipes"
Cohesion: 0.40
Nodes (4): 5. Integrations & Business Rules, 6. Security, 7. Before Completing Tasks, pipes

### Community 125 - "General Guidelines for working with Nx"
Cohesion: 0.50
Nodes (3): General Guidelines for working with Nx, Scaffolding & Generators, When to use nx_docs

### Community 126 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 127 - "filters/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 128 - "kafka-ui"
Cohesion: 0.29
Nodes (7): container_name, depends_on, environment, image, networks, ports, kafka-ui

### Community 129 - "configurations"
Cohesion: 0.40
Nodes (5): development, production, buildTarget, buildTarget, configurations

### Community 130 - "env"
Cohesion: 0.14
Nodes (16): TS_NODE_BASEURL, TS_NODE_PROJECT, executor, options, executor, options, executor, options (+8 more)

### Community 131 - "Redundant npm Scripts After Import"
Cohesion: 0.50
Nodes (4): React Router 7 — Keep ALL scripts, Redundant npm Scripts After Import, Standalone Vite App (`create-vite`), TanStack Start

### Community 133 - "authorizer.decorator.ts"
Cohesion: 0.11
Nodes (9): AuthorizerController, HealthModule, AUTH_TYPE_KEY, AuthType, AuthTypeType, Auth(), Public(), MetricsModule (+1 more)

### Community 141 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 145 - "guards/project.json"
Cohesion: 0.18
Nodes (10): name, passWithNoTests, projectType, $schema, sourceRoot, tags, // targets, lint (+2 more)

### Community 146 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 147 - "USER"
Cohesion: 0.50
Nodes (4): USER, CREATE, GET_ALL, GET_BY_USER_ID

### Community 148 - "INVOICE"
Cohesion: 0.33
Nodes (6): INVOICE, CREATE, GET_LIST, MARK_PAID, SEND, UPDATE

### Community 151 - "targets"
Cohesion: 0.22
Nodes (9): passWithNoTests, dependsOn, executor, targets, lint, prune, test, typecheck (+1 more)

### Community 152 - "Run Tests"
Cohesion: 0.50
Nodes (3): Rules, Run Tests, Workflow

### Community 154 - "kafka"
Cohesion: 0.25
Nodes (8): container_name, environment, image, networks, ports, restart, volumes, kafka

### Community 158 - "middlewares/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 159 - "product/src/app/modules/product/product.module.ts"
Cohesion: 0.25
Nodes (3): ProductController, ProductModule, @nestjs/typeorm

### Community 168 - "redis"
Cohesion: 0.29
Nodes (7): container_name, image, networks, ports, restart, volumes, redis

### Community 169 - "redis-insight"
Cohesion: 0.29
Nodes (7): container_name, depends_on, image, networks, ports, volumes, redis-insight

### Community 172 - "ref_path"
Cohesion: 0.29
Nodes (4): { join }, { NxAppWebpackPlugin }, puppeteer@^25.18.1, puppeteer

### Community 174 - "prometheus"
Cohesion: 0.22
Nodes (9): command, container_name, extra_hosts, image, networks, ports, restart, volumes (+1 more)

### Community 175 - "copy-workspace-modules"
Cohesion: 0.25
Nodes (8): cache, dependsOn, executor, options, outputs, buildTarget, options, copy-workspace-modules

### Community 179 - "grafana"
Cohesion: 0.25
Nodes (8): container_name, depends_on, environment, image, networks, ports, volumes, grafana

### Community 180 - "observability/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 183 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @commitlint/config-conventional@^21.2.4, husky@^9.1.7, jest-util@~30.5.1, @nestjs/config@^12.0.1, @nestjs/swagger@^12.0.2, @nx/oxlint@23.3.0, @nx/web@23.3.0 (+25 more)

### Community 184 - "user.guard.ts"
Cohesion: 0.06
Nodes (28): MetadataKeys, PROCESS_ID, START_TIME, USER_DATA, HTTP_MESSAGE, BAD_REQUEST, CREATED, DELETED (+20 more)

### Community 185 - "product/project.json"
Cohesion: 0.33
Nodes (5): name, projectType, $schema, sourceRoot, tags

### Community 186 - "promtail"
Cohesion: 0.29
Nodes (7): command, container_name, depends_on, image, networks, volumes, promtail

### Community 187 - "loki"
Cohesion: 0.33
Nodes (6): command, container_name, image, networks, ports, loki

### Community 188 - "saga-orchestration/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 189 - "product/src/app/app.module.ts"
Cohesion: 0.33
Nodes (4): getEnv, env, typeorm-naming-strategies@^4.1.0, typeorm-naming-strategies

### Community 191 - "authorizer/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 195 - "@nx/webpack"
Cohesion: 0.18
Nodes (8): { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, @nx/webpack@23.3.0, @nx/webpack

### Community 196 - "prune-lockfile"
Cohesion: 0.33
Nodes (6): cache, dependsOn, executor, inputs, outputs, prune-lockfile

### Community 199 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{js,jsx,ts,tsx}, *.{md,json,yml,yaml,html}

### Community 215 - "AUTHORIZER"
Cohesion: 0.67
Nodes (3): AUTHORIZER, LOGIN, VERIFY_USER_TOKEN

### Community 216 - "MEDIA"
Cohesion: 0.67
Nodes (3): MEDIA, DESTROY_FILE, UPLOAD_FILE

### Community 217 - "PRODUCT"
Cohesion: 0.67
Nodes (3): PRODUCT, CREATE, GET_LIST

### Community 219 - "SagaRepo"
Cohesion: 0.07
Nodes (26): MongoModule, SAGA_STATUS, COMPENSATED, COMPENSATING, COMPLETED, FAILED, PENDING, RUNNING (+18 more)

## Knowledge Gaps
- **103 isolated node(s):** `CREATE`, `GET_ALL`, `GET_BY_USER_ID`, `CREATE`, `GET_LIST` (+98 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1830 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `authorizer.service.ts`, `authorizer.decorator.ts`, `zod`, `media.controller.ts`, `user-access/src/app/app.module.ts`, `invoice.repo.ts`, `bff-mobile/src/app/app.module.ts`, `dependencies`, `lib/throttler.config.ts`, `product/src/app/modules/product/product.module.ts`, `mongo.config.ts`, `pdf-generator/src/app/modules/invoice/invoice.module.ts`, `ref_path`, `product.integration.spec.ts`, `user.guard.ts`, `invoice/src/app/modules/invoice/controllers/invoice.controller.ts`, `package.json`, `mail.service.ts`, `authorizer/src/app/app.module.ts`, `@nestjs/common`, `product/src/app/app.module.ts`, `.stripe`, `invoice.service.ts`, `user.service.ts`, `pdf-generator/src/app/app.module.ts`, `SagaRepo`, `@nestjs/common`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **What connects `CREATE`, `GET_ALL`, `GET_BY_USER_ID` to the rest of the system?**
  _103 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.04994192799070848 - nodes in this community are weakly interconnected._
- **Why does `TCP_SERVICES` connect `@nestjs/common` to `@nestjs/common`, `zod`, `media.controller.ts`, `product/src/app/app.module.ts`, `invoice.service.ts`, `@nestjs/common`, `pdf-generator/src/app/app.module.ts`, `user.service.ts`, `bff-mobile/src/app/app.module.ts`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/microservices` connect `@nestjs/common` to `mail.service.ts`, `@nestjs/common`, `authorizer.service.ts`, `zod`, `invoice.service.ts`, `dependencies`, `bff-mobile/src/app/app.module.ts`, `user.guard.ts`, `invoice/src/app/modules/invoice/controllers/invoice.controller.ts`, `lib/throttler.config.ts`, `package.json`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._