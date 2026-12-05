# Graph Report - einvoice  (2026-12-05)

## Corpus Check
- 374 files · ~50,632 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 18, .proto 2, .graphify-bak 1)

## Summary
- 3085 nodes · 4839 edges · 219 communities (163 shown, 56 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `adb3f2d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- targets
- targets
- targets
- serve
- prune-lockfile
- saga.repo.ts
- compilerOptions
- UserRepo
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
- base.config.ts
- authorizer.service.ts
- prune-lockfile
- invoice/src/app/modules/invoice/controllers/invoice.controller.ts
- product.dto.ts
- bff-mobile/src/app/app.module.ts
- steps
- dependencies
- invoice/mappers/index.ts
- Nx Workspace Exploration
- compilerOptions
- bff/src/configuration/env.config.ts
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
- Invoice
- bff/tsconfig.json
- ProcessId
- HTTP_MESSAGE
- prune-lockfile
- pdf-generator/tsconfig.json
- .claude/CLAUDE.md
- ProductController
- Product
- media/tsconfig.json
- bff/src/app/app.module.ts
- Steps
- invoice/tsconfig.json
- mail.service.ts
- invoice/src/configuration/env.config.ts
- @nestjs/common
- promtail-config.yaml
- product/tsconfig.json
- Development Guidelines
- compilerOptions
- Refinement Principles
- keycloak
- pgadmin
- product/src/app/modules/product/product.module.ts
- mongodb
- Link Workspace Packages
- .oxlintrc.json
- .stripe
- invoice.dto.ts
- TcpSuccess
- invoice.repo.ts
- compilerOptions
- mail/tsconfig.json
- compilerOptions
- compilerOptions
- stripe.config.ts
- AppModule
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
- lib/throttler.config.ts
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
- UserGuard
- React Router 7 (Vite-Based)
- pipes
- General Guidelines for working with Nx
- user.service.ts
- authorizer-grpc.controller.ts
- kafka-ui
- configurations
- env
- Redundant npm Scripts After Import
- constants
- .login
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
- observability/tsconfig.json
- verify-typecheck.md
- schemas/tsconfig.json
- .create
- redis
- redis-insight
- user-grpc.controller.ts
- auth.helper.ts
- ref_path
- memory-graph.md
- pdf-generator/src/app/modules/invoice/invoice.module.ts
- copy-workspace-modules
- PdfService
- @nx/node
- AUTHORIZER
- grafana
- observability/project.json
- package.json
- tcp-logging.interceptor.ts
- product/project.json
- promtail
- loki
- saga-orchestration/project.json
- SEND_INVOICE_STEP
- compilerOptions
- authorizer/tsconfig.json
- MEDIA
- authorizer/webpack.config.js
- product/src/app/modules/product/product.module.ts
- @nx/webpack
- prune-lockfile
- bff-mobile/webpack.config.js
- PRODUCT
- saga-orchestration/README.md
- KEYCLOAK
- PDF_GENERATOR
- invoice/webpack.config.js
- mail/webpack.config.js
- pdf-generator/webpack.config.js
- product.entity.ts
- zod
- CreateProductTable1795442104441
- product/webpack.config.js
- SagaRepo
- observability/README.md

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 98 edges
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
- ``apps/invoice/src/app/modules/invoice/mappers/index.ts`` --references--> `round2()`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/invoice/mappers/index.ts
- ``apps/invoice/src/app/modules/invoice/mappers/index.ts`` --references--> `invoiceRequestMapping()`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/invoice/mappers/index.ts
- `Vấn đề` --references--> `invoiceRequestMapping()`  [INFERRED]
  FIX.md → apps/invoice/src/app/modules/invoice/mappers/index.ts

## Import Cycles
- None detected.

## Communities (219 total, 56 thin omitted)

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

### Community 5 - "saga.repo.ts"
Cohesion: 0.16
Nodes (13): SAGA_STATUS, COMPENSATED, COMPENSATING, COMPLETED, FAILED, PENDING, RUNNING, SAGA_TYPE (+5 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (34): compilerOptions, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, ignoreDeprecations, importHelpers, lib (+26 more)

### Community 7 - "UserRepo"
Cohesion: 0.25
Nodes (3): UserRepo, CreateUser, User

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
Cohesion: 0.10
Nodes (14): CloudinaryModule, CloudinaryService, MediaController, MediaModule, MediaService, CLOUDINARY_CONFIG, CloudinaryConfig, createCloudinaryConfig() (+6 more)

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

### Community 18 - "base.config.ts"
Cohesion: 0.07
Nodes (32): configSchema, Env, validateEnv, AppModule, allConfigs, configSchema, Env, getEnv (+24 more)

### Community 19 - "authorizer.service.ts"
Cohesion: 0.11
Nodes (11): AppModule, AuthorizerModule, KeycloakModule, KeycloakHttpService, allConfigs, getEnv, KEYCLOAK_CONFIG, KeycloakConfig (+3 more)

### Community 20 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 22 - "product.dto.ts"
Cohesion: 0.22
Nodes (8): baseEntityResponseSchema, createProductRequestSchema, MobileProductResponseDto, mobileProductResponseSchema, productResponseSchema, createUserRequestSchema, UserResponseDto, userResponseSchema

### Community 23 - "bff-mobile/src/app/app.module.ts"
Cohesion: 0.10
Nodes (25): bootstrap(), AppModule, ProductModule, allConfigs, configSchema, Env, getEnv, validateEnv (+17 more)

### Community 24 - "steps"
Cohesion: 0.10
Nodes (20): jobs, main, runs-on, steps, name, on, pull_request, push (+12 more)

### Community 25 - "dependencies"
Cohesion: 0.05
Nodes (43): dependencies, express@^5.3.0, @grpc/grpc-js@^1.14.7, @grpc/proto-loader@^0.8.1, ioredis@^6.0.0, jsonwebtoken@^9.0.3, jwks-rsa@^4.1.0, kafkajs@^2.2.4 (+35 more)

### Community 26 - "invoice/mappers/index.ts"
Cohesion: 0.18
Nodes (13): createCheckoutSessionMapping(), invoiceRequestMapping(), round2(), `apps/invoice/src/app/modules/invoice/mappers/index.ts`, `apps/pdf-generator/.../invoice-pdf.service.ts`, Chưa làm, FIX: invoice price mismatch (DB / PDF / Stripe), Lưu ý (+5 more)

### Community 27 - "Nx Workspace Exploration"
Cohesion: 0.10
Nodes (18): Affected Projects, Affected Projects, "Cannot find configuration for task X:target", Common Exploration Patterns, "How do I build/test/lint project X?", Listing Projects, Listing Projects, Nx Workspace Exploration (+10 more)

### Community 28 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 29 - "bff/src/configuration/env.config.ts"
Cohesion: 0.07
Nodes (21): HealthController, HealthModule, HealthService, configSchema, Env, getEnv, optionalPositiveInt, validateEnv (+13 more)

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
Nodes (26): PERMISSION, INVOICE_CREATE, INVOICE_DELETE, INVOICE_GET_ALL, INVOICE_GET_BY_ID, INVOICE_SEND, INVOICE_UPDATE, PRODUCT_CREATE (+18 more)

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
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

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
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 52 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 53 - "product.integration.spec.ts"
Cohesion: 0.21
Nodes (3): ProductRepo, ProductService, CreateProductRequestDto

### Community 54 - "Invoice"
Cohesion: 0.10
Nodes (7): InvoiceRepo, SendInvoiceSagaContext, SendInvoiceSagaSteps, InvoiceService, touch(), Invoice, UpdateInvoice

### Community 55 - "bff/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 56 - "ProcessId"
Cohesion: 0.15
Nodes (6): InvoiceController, ProcessId, UserData, UpdateInvoiceRequestDto, AuthorizedMetadataDto, getProcessId()

### Community 57 - "HTTP_MESSAGE"
Cohesion: 0.14
Nodes (14): HTTP_MESSAGE, BAD_REQUEST, CREATED, DELETED, FAILED, FORBIDDEN, INTERNAL_SERVER_ERROR, NOT_FOUND (+6 more)

### Community 58 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 59 - "pdf-generator/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 63 - "media/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 64 - "bff/src/app/app.module.ts"
Cohesion: 0.15
Nodes (17): AuthorizerModule, InvoiceModule, ProductModule, UserModule, WebhookModule, TcpProvider(), TCP_SERVICES, AUTHORIZER_SERVICE (+9 more)

### Community 65 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Discover Available Generators, 2. Match Generator to User Request, 3. Get Generator Options, 4. Read Generator Source Code, 5. Examine Existing Patterns, 6. Dry-Run to Verify File Placement, 7. Run the Generator, 8. Modify Generated Code (If Needed) (+5 more)

### Community 66 - "invoice/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 67 - "mail.service.ts"
Cohesion: 0.07
Nodes (23): AppModule, MailController, MailModule, MailService, TEMPLATE_DIR, allConfigs, configSchema, Env (+15 more)

### Community 68 - "invoice/src/configuration/env.config.ts"
Cohesion: 0.13
Nodes (15): AppModule, InvoiceModule, allConfigs, configSchema, Env, getEnv, validateEnv, createKafkaConfig() (+7 more)

### Community 69 - "@nestjs/common"
Cohesion: 0.32
Nodes (11): bootstrap(), bootstrap(), APP_CONFIG, AppConfig, AppEnv, BaseEnv, setupSwagger(), @nestjs/config (+3 more)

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

### Community 77 - "product/src/app/modules/product/product.module.ts"
Cohesion: 0.22
Nodes (5): ProductController, ProductModule, TypeOrmEnv, TypeOrmProvider, @nestjs/typeorm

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
Cohesion: 0.12
Nodes (4): WebhookController, StripeWebhookService, Auth(), Public()

### Community 82 - "invoice.dto.ts"
Cohesion: 0.10
Nodes (19): INVOICE_STATUS, CREATED, PAID, SENT, ClientRequestDto, clientRequestSchema, clientResponseSchema, createInvoiceRequestSchema (+11 more)

### Community 83 - "TcpSuccess"
Cohesion: 0.12
Nodes (8): AuthorizerController, KeycloakController, UserController, RequestParams, TcpLoggingInterceptor, TcpResponse, TcpSuccess(), ProductTcpResponse

### Community 84 - "invoice.repo.ts"
Cohesion: 0.14
Nodes (12): RoleModule, logger, MONGO_CLIENT, MONGO_DB, MongoModule, COLLECTIONS, INVOICE, ROLE (+4 more)

### Community 85 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 86 - "mail/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 87 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 88 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, module, moduleResolution, outDir, types, extends, include

### Community 89 - "stripe.config.ts"
Cohesion: 0.18
Nodes (7): PaymentModule, StripeService, STRIPE_CONFIG, StripeConfig, CreateCheckoutSessionRequest, stripe@^23.2.0, stripe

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

### Community 102 - "lib/throttler.config.ts"
Cohesion: 0.27
Nodes (9): reflector, ThrottleLimit, THROTTLER_CONFIG, ThrottlerConfig, THROTTLER_GROUP, AUTHORIZER, INVOICE, PRODUCT (+1 more)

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
Cohesion: 0.30
Nodes (11): ThrottleGroup(), TCP_REQUEST_MESSAGE, ProductResponseDto, ResponseDto, ResponseSchema, RequestSchema, TCPRequestDto, sendTcpRequest() (+3 more)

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

### Community 122 - "UserGuard"
Cohesion: 0.11
Nodes (15): AUTH_TYPE_KEY, AuthType, AuthTypeType, UserGuard, AuthorizerService, AuthorizeResponseWire, getAccessToken(), setUserData() (+7 more)

### Community 123 - "React Router 7 (Vite-Based)"
Cohesion: 0.40
Nodes (5): Build Output, Generated Types Directory, React Router 7 (Vite-Based), Targets, tsconfig Notes

### Community 124 - "pipes"
Cohesion: 0.40
Nodes (4): 5. Integrations & Business Rules, 6. Security, 7. Before Completing Tasks, pipes

### Community 125 - "General Guidelines for working with Nx"
Cohesion: 0.50
Nodes (3): General Guidelines for working with Nx, Scaffolding & Generators, When to use nx_docs

### Community 126 - "user.service.ts"
Cohesion: 0.23
Nodes (4): createUserRequestMapping(), UserService, CreateUserRequestDto, CreateKeycloakUserTcpReq

### Community 127 - "authorizer-grpc.controller.ts"
Cohesion: 0.18
Nodes (5): AuthorizerGrpcController, AuthorizerService, VerifyUserTokenRequest, VerifyUserTokenResponse, UserAccessService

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

### Community 141 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 145 - "guards/project.json"
Cohesion: 0.18
Nodes (10): name, passWithNoTests, projectType, $schema, sourceRoot, tags, // targets, lint (+2 more)

### Community 146 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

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

### Community 159 - "observability/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 161 - "schemas/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 168 - "redis"
Cohesion: 0.29
Nodes (7): container_name, image, networks, ports, restart, volumes, redis

### Community 169 - "redis-insight"
Cohesion: 0.29
Nodes (7): container_name, depends_on, image, networks, ports, volumes, redis-insight

### Community 170 - "user-grpc.controller.ts"
Cohesion: 0.19
Nodes (7): UserGrpcController, Serialized, GrpcResponse, GrpcSuccess(), GrpcUserResponse, UserById, UserTcpResponse

### Community 171 - "auth.helper.ts"
Cohesion: 0.20
Nodes (8): getAccessToken(), TestUserCredentials, LoginRequestDto, loginRequestSchema, LoginResponseDto, loginResponseSchema, axios@^1.20.0, axios

### Community 172 - "ref_path"
Cohesion: 0.33
Nodes (4): ejs@^7.0.2, puppeteer@^25.18.1, ejs, puppeteer

### Community 175 - "copy-workspace-modules"
Cohesion: 0.25
Nodes (8): cache, dependsOn, executor, options, outputs, buildTarget, options, copy-workspace-modules

### Community 178 - "AUTHORIZER"
Cohesion: 0.67
Nodes (3): AUTHORIZER, LOGIN, VERIFY_USER_TOKEN

### Community 179 - "grafana"
Cohesion: 0.25
Nodes (8): container_name, depends_on, environment, image, networks, ports, volumes, grafana

### Community 180 - "observability/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 183 - "package.json"
Cohesion: 0.03
Nodes (84): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, husky@^9.1.7, jest-environment-node@~30.5.2, jest-util@~30.5.1, lint-staged@^17.6.0, @nestjs/config@^12.0.1 (+76 more)

### Community 184 - "tcp-logging.interceptor.ts"
Cohesion: 0.15
Nodes (9): MetadataKeys, PROCESS_ID, START_TIME, USER_DATA, AllExceptionFilter, LoggerMiddleware, stringifyForLog(), express (+1 more)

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

### Community 189 - "SEND_INVOICE_STEP"
Cohesion: 0.40
Nodes (5): SEND_INVOICE_STEP, CREATE_PAYMENT, GENERATE_PDF, UPDATE_INVOICE, UPLOAD_FILE

### Community 190 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 191 - "authorizer/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 192 - "MEDIA"
Cohesion: 0.67
Nodes (3): MEDIA, DESTROY_FILE, UPLOAD_FILE

### Community 194 - "product/src/app/modules/product/product.module.ts"
Cohesion: 0.20
Nodes (8): configSchema, Env, getEnv, validateEnv, env, typeOrmEnvSchema, typeorm-naming-strategies@^4.1.0, typeorm-naming-strategies

### Community 195 - "@nx/webpack"
Cohesion: 0.18
Nodes (8): { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, @nx/webpack@23.3.0, @nx/webpack

### Community 196 - "prune-lockfile"
Cohesion: 0.33
Nodes (6): cache, dependsOn, executor, inputs, outputs, prune-lockfile

### Community 199 - "PRODUCT"
Cohesion: 0.67
Nodes (3): PRODUCT, CREATE, GET_LIST

### Community 209 - "product.entity.ts"
Cohesion: 0.24
Nodes (3): BaseEntity, typeorm@^1.1.2, typeorm

### Community 211 - "zod"
Cohesion: 0.15
Nodes (14): authorizedMetadataSchema, AuthorizeResponseDto, authorizeResponseSchema, LoginTcpResponse, baseSchema, CreateRole, roleSchema, UpdateRole (+6 more)

### Community 219 - "SagaRepo"
Cohesion: 0.18
Nodes (3): errorMessage(), SagaRepo, Saga

## Knowledge Gaps
- **103 isolated node(s):** `PROCESS_ID`, `START_TIME`, `USER_DATA`, `PRODUCT_ALREADY_EXISTS`, `USER_ALREADY_EXISTS` (+98 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1814 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **56 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `bff/src/app/app.module.ts` to `saga.repo.ts`, `media.controller.ts`, `base.config.ts`, `authorizer.service.ts`, `bff-mobile/src/app/app.module.ts`, `dependencies`, `invoice/mappers/index.ts`, `bff/src/configuration/env.config.ts`, `mongo.config.ts`, `PERMISSION`, `user-grpc.controller.ts`, `ref_path`, `pdf-generator/src/app/modules/invoice/invoice.module.ts`, `product.integration.spec.ts`, `Invoice`, `package.json`, `ProcessId`, `tcp-logging.interceptor.ts`, `mail.service.ts`, `invoice/src/configuration/env.config.ts`, `@nestjs/common`, `product/src/app/modules/product/product.module.ts`, `.stripe`, `product.entity.ts`, `TcpSuccess`, `invoice.repo.ts`, `stripe.config.ts`, `lib/throttler.config.ts`, `@nestjs/common`, `UserGuard`, `user.service.ts`, `authorizer-grpc.controller.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **What connects `PROCESS_ID`, `START_TIME`, `USER_DATA` to the rest of the system?**
  _103 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.04994192799070848 - nodes in this community are weakly interconnected._
- **Why does `HTTP_MESSAGE` connect `HTTP_MESSAGE` to `user-grpc.controller.ts`, `media.controller.ts`, `TcpSuccess`, `@nestjs/common`, `tcp-logging.interceptor.ts`, `bff/src/configuration/env.config.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `bff/src/app/app.module.ts`, `product/src/app/modules/product/product.module.ts`, `mail.service.ts`, `invoice/src/configuration/env.config.ts`, `lib/throttler.config.ts`, `auth.helper.ts`, `media.controller.ts`, `product/src/app/modules/product/product.module.ts`, `base.config.ts`, `invoice.dto.ts`, `invoice.repo.ts`, `@nestjs/common`, `product.dto.ts`, `bff-mobile/src/app/app.module.ts`, `dependencies`, `stripe.config.ts`, `bff/src/configuration/env.config.ts`, `package.json`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._