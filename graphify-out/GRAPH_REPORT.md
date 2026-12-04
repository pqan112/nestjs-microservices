# Graph Report - einvoice  (2026-12-04)

## Corpus Check
- 356 files · ~48,478 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 18, .proto 2, .graphify-bak 1)

## Summary
- 2930 nodes · 4594 edges · 221 communities (154 shown, 67 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `63b6410e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- targets
- targets
- targets
- serve
- prune-lockfile
- AuthorizerController
- compilerOptions
- package.json
- Common Issues
- user.service.ts
- ci-poll-decide.mjs
- compilerOptions
- Next.js
- @nestjs/common
- Monitor CI Command
- Monitor CI Command
- targets
- nx.json
- cloudinary.service.ts
- base.config.ts
- prune-lockfile
- user-grpc.controller.ts
- mongo.config.ts
- SEND_INVOICE_STEP
- steps
- dependencies
- AuthorizerService
- Nx Workspace Exploration
- compilerOptions
- SagaRepo
- prune-lockfile
- Status Handling by Code
- Jest
- Refactor
- Examples
- Examples
- role.repo.ts
- PERMISSION
- compilerOptions
- bff/src/app/app.module.ts
- Nx NestJS API Template
- bff-mobile/tsconfig.json
- migrate-oxlint/SKILL.md
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- lib/throttler.config.ts
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- invoice.service.ts
- HTTP_MESSAGE
- bff/tsconfig.json
- ProcessId
- mail.service.ts
- prune-lockfile
- pdf-generator/tsconfig.json
- .claude/CLAUDE.md
- invoice/mappers/index.ts
- pdf-generator/src/app/modules/invoice/invoice.module.ts
- compilerOptions
- invoice/src/app/modules/invoice/controllers/invoice.controller.ts
- Steps
- invoice/tsconfig.json
- .stripe
- ProductController
- product/src/configuration/env.config.ts
- KeycloakHttpService
- product/tsconfig.json
- Development Guidelines
- compilerOptions
- Refinement Principles
- keycloak
- pgadmin
- ProductService
- mongodb
- Link Workspace Packages
- .oxlintrc.json
- .create
- compilerOptions
- compilerOptions
- product.integration.spec.ts
- product/src/app/modules/product/product.module.ts
- mail/tsconfig.json
- AppModule
- authorizer/tsconfig.json
- user-access/src/configuration/configuration.ts
- @nestjs/common
- interfaces/project.json
- compilerOptions
- user-access/tsconfig.json
- Commands
- ci-state-update.mjs
- TURBOREPO.md
- Fix Orders
- configuration/project.json
- constants/project.json
- filters/project.json
- interceptors/project.json
- compilerOptions
- middlewares/project.json
- pipes/project.json
- schemas/project.json
- utils/project.json
- allowBuilds
- ProductController
- services
- postgres
- VITE.md
- Vite
- Vue-Specific
- decorators/project.json
- entities/project.json
- bff/src/app/modules/invoice/controllers/invoice.controller.ts
- TanStack Start (Vite-Based)
- React-Specific
- nx-run-tasks/SKILL.md
- @nx/jest
- scripts
- bff/src/configuration/env.config.ts
- React Router 7 (Vite-Based)
- pipes
- General Guidelines for working with Nx
- compilerOptions
- product/src/app/modules/product/product.module.ts
- kafka-ui
- configurations
- env
- Redundant npm Scripts After Import
- constants
- ERROR_CODE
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
- interceptors/tsconfig.json
- UserGuard
- INVOICE
- nestjs-validation.md
- database.md
- targets
- Run Tests
- interfaces/README.md
- kafka
- user.guard.ts
- guards
- AUTHORIZER
- user.repo.ts
- verify-typecheck.md
- devDependencies
- MEDIA
- redis
- redis-insight
- PRODUCT
- middlewares/tsconfig.json
- tsconfig.base.json
- memory-graph.md
- seed.js
- copy-workspace-modules
- ref_path
- authorizer-response.interface.ts
- AllExceptionFilter
- PermissionGuard
- bff-mobile/webpack.config.js
- AppModule
- USER
- product/project.json
- tslib@^2.8.1
- bff/webpack.config.js
- saga-orchestration/project.json
- invoice/webpack.config.js
- pdf-generator/webpack.config.js
- product/webpack.config.js
- user-access/webpack.config.js
- @grpc/proto-loader@^0.8.1
- @commitlint/config-conventional@^21.2.4
- @nx/webpack
- prune-lockfile
- product.entity.ts
- @nestjs/schematics@^12.0.10
- saga-orchestration/README.md
- @nestjs/testing@^12.2.0
- webpack@^5.112.0
- @nx/eslint-plugin@23.3.0
- webpack-cli@^7.2.3
- @nx/nest@23.3.0
- oxlint@^1.89.0
- @types/ejs@^3.1.5
- @types/jsonwebtoken@^9.0.10
- CreateProductTable1795442104441
- InvoicePdfService
- @types/streamifier@^0.1.2
- lint-staged
- nx@23.3.0
- @types/jest@~30.0.0

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 95 edges
2. `TCP_SERVICES` - 39 edges
3. `@nestjs/microservices` - 37 edges
4. `zod` - 34 edges
5. `@nestjs/config` - 33 edges
6. `PERMISSION` - 27 edges
7. `ERROR_CODE` - 24 edges
8. `ProcessId` - 24 edges
9. `TcpSuccess()` - 23 edges
10. `HTTP_MESSAGE` - 22 edges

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

## Communities (221 total, 67 thin omitted)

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

### Community 5 - "AuthorizerController"
Cohesion: 0.09
Nodes (6): AuthorizerController, AuthorizerController, LoginRequestDto, loginRequestSchema, LoginResponseDto, loginResponseSchema

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, ignoreDeprecations, importHelpers, lib (+25 more)

### Community 7 - "package.json"
Cohesion: 0.10
Nodes (20): @commitlint/cli@^21.2.4, @nx/node@23.3.0, @nx/web@23.3.0, prettier@~3.9.10, @swc/helpers@~0.5.23, ts-jest@^29.4.15, ts-node@10.9.2, webpack-dev-server@^6.1.0 (+12 more)

### Community 8 - "Common Issues"
Cohesion: 0.07
Nodes (29): Application vs Library Detection, Common Issues, Dependency Version Conflicts, Directory Conventions, ESLint Config Handling, ESLint Version Pinning (Critical), Explicit Executor Path Fixups, Frontend tsconfig Base Settings (Critical) (+21 more)

### Community 9 - "user.service.ts"
Cohesion: 0.14
Nodes (5): UserController, createUserRequestMapping(), UserService, CreateUserRequestDto, CreateKeycloakUserTcpReq

### Community 10 - "ci-poll-decide.mjs"
Cohesion: 0.10
Nodes (25): args, backoff(), buildOutput(), categorizeTasks(), classify(), envRerunCount, expectedSha, formatMessage() (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 12 - "Next.js"
Cohesion: 0.07
Nodes (26): ESLint: Self-Contained `eslint-config-next`, Fix Order — Non-Nx Source (create-next-app), Fix Order — Nx Source (Subdirectory Import), Iteration Log, Mixed Next.js + Vite Coexistence, `next.config.js` Lint Warning, `next-env.d.ts`, Next.js (+18 more)

### Community 13 - "@nestjs/common"
Cohesion: 0.23
Nodes (17): bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap() (+9 more)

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

### Community 18 - "cloudinary.service.ts"
Cohesion: 0.12
Nodes (10): CloudinaryModule, CloudinaryService, MediaController, MediaModule, MediaService, CLOUDINARY_CONFIG, CloudinaryConfig, createCloudinaryConfig() (+2 more)

### Community 19 - "base.config.ts"
Cohesion: 0.09
Nodes (23): configSchema, Env, getEnv, validateEnv, AppModule, allConfigs, configSchema, Env (+15 more)

### Community 20 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 21 - "user-grpc.controller.ts"
Cohesion: 0.29
Nodes (6): UserGrpcController, Serialized, GrpcResponse, GrpcSuccess(), GrpcUserResponse, UserById

### Community 22 - "mongo.config.ts"
Cohesion: 0.18
Nodes (5): logger, MONGO_CLIENT, MONGO_DB, MongoModule, SagaOrchestrationModule

### Community 23 - "SEND_INVOICE_STEP"
Cohesion: 0.40
Nodes (5): SEND_INVOICE_STEP, CREATE_PAYMENT, GENERATE_PDF, UPDATE_INVOICE, UPLOAD_FILE

### Community 24 - "steps"
Cohesion: 0.10
Nodes (20): jobs, main, runs-on, steps, name, on, pull_request, push (+12 more)

### Community 25 - "dependencies"
Cohesion: 0.05
Nodes (43): dependencies, axios@^1.20.0, cache-manager@^7.2.9, cloudinary@^2.11.0, express@^5.3.0, @grpc/grpc-js@^1.14.7, ioredis@^6.0.0, jsonwebtoken@^9.0.3 (+35 more)

### Community 26 - "AuthorizerService"
Cohesion: 0.18
Nodes (6): AuthorizerGrpcController, AuthorizerService, VerifyUserTokenRequest, VerifyUserTokenResponse, UserAccessService, AuthorizeResponseWire

### Community 27 - "Nx Workspace Exploration"
Cohesion: 0.10
Nodes (18): Affected Projects, Affected Projects, "Cannot find configuration for task X:target", Common Exploration Patterns, "How do I build/test/lint project X?", Listing Projects, Listing Projects, Nx Workspace Exploration (+10 more)

### Community 28 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 29 - "SagaRepo"
Cohesion: 0.09
Nodes (22): SAGA_STATUS, COMPENSATED, COMPENSATING, COMPLETED, FAILED, PENDING, RUNNING, SAGA_TYPE (+14 more)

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

### Community 36 - "role.repo.ts"
Cohesion: 0.13
Nodes (11): RoleRepo, RoleModule, RoleService, ROLE, ACCOUNTANT, ADMINISTRATOR, toResponse(), CreateRole (+3 more)

### Community 37 - "PERMISSION"
Cohesion: 0.09
Nodes (23): PERMISSION, INVOICE_CREATE, INVOICE_DELETE, INVOICE_GET_ALL, INVOICE_GET_BY_ID, INVOICE_SEND, INVOICE_UPDATE, PRODUCT_CREATE (+15 more)

### Community 38 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 39 - "bff/src/app/app.module.ts"
Cohesion: 0.10
Nodes (27): ProductModule, allConfigs, AuthorizerModule, InvoiceModule, ProductModule, UserModule, WebhookModule, GRPC_CONFIG (+19 more)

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
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 46 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 47 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 48 - "lib/throttler.config.ts"
Cohesion: 0.23
Nodes (11): groupOf(), reflector, ThrottleLimit, THROTTLER_CONFIG, ThrottlerConfig, ThrottlerProvider, THROTTLER_GROUP, AUTHORIZER (+3 more)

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

### Community 53 - "invoice.service.ts"
Cohesion: 0.06
Nodes (30): InvoiceModule, InvoiceRepo, SendInvoiceSagaContext, SendInvoiceSagaSteps, InvoiceService, KAFKA_CONFIG, KafkaConfig, KafkaProvider() (+22 more)

### Community 54 - "HTTP_MESSAGE"
Cohesion: 0.14
Nodes (14): HTTP_MESSAGE, BAD_REQUEST, CREATED, DELETED, FAILED, FORBIDDEN, INTERNAL_SERVER_ERROR, NOT_FOUND (+6 more)

### Community 55 - "bff/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 56 - "ProcessId"
Cohesion: 0.17
Nodes (4): InvoiceController, UserData, UpdateInvoiceRequestDto, AuthorizedMetadataDto

### Community 57 - "mail.service.ts"
Cohesion: 0.08
Nodes (19): AppModule, MailController, MailModule, MailService, TEMPLATE_DIR, allConfigs, configSchema, Env (+11 more)

### Community 58 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 59 - "pdf-generator/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 61 - "invoice/mappers/index.ts"
Cohesion: 0.10
Nodes (17): createCheckoutSessionMapping(), invoiceRequestMapping(), round2(), PaymentModule, StripeService, `apps/invoice/src/app/modules/invoice/mappers/index.ts`, `apps/pdf-generator/.../invoice-pdf.service.ts`, Chưa làm (+9 more)

### Community 63 - "compilerOptions"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 64 - "invoice/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.11
Nodes (19): STRIPE_CONFIG, baseEntityResponseSchema, ClientRequestDto, clientRequestSchema, clientResponseSchema, createInvoiceRequestSchema, invoiceResponseSchema, ItemRequestDto (+11 more)

### Community 65 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Discover Available Generators, 2. Match Generator to User Request, 3. Get Generator Options, 4. Read Generator Source Code, 5. Examine Existing Patterns, 6. Dry-Run to Verify File Placement, 7. Run the Generator, 8. Modify Generated Code (If Needed) (+5 more)

### Community 66 - "invoice/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 69 - "product/src/configuration/env.config.ts"
Cohesion: 0.29
Nodes (6): AppModule, allConfigs, configSchema, Env, getEnv, validateEnv

### Community 70 - "KeycloakHttpService"
Cohesion: 0.08
Nodes (17): AppModule, AuthorizerModule, KeycloakController, KeycloakModule, KeycloakHttpService, allConfigs, configSchema, Env (+9 more)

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
Cohesion: 0.18
Nodes (11): PGADMIN_DEFAULT_EMAIL, PGADMIN_DEFAULT_PASSWORD, container_name, depends_on, environment, image, networks, ports (+3 more)

### Community 78 - "mongodb"
Cohesion: 0.20
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, container_name, environment, image, networks, ports, restart (+2 more)

### Community 79 - "Link Workspace Packages"
Cohesion: 0.20
Nodes (9): bun, Detect Package Manager, Examples, Link Workspace Packages, Notes, npm, pnpm, Workflow (+1 more)

### Community 80 - ".oxlintrc.json"
Cohesion: 0.07
Nodes (21): extends, plugins, extends, plugins, extends, plugins, extends, plugins (+13 more)

### Community 81 - ".create"
Cohesion: 0.15
Nodes (6): UserController, AUTH_TYPE_KEY, AuthType, AuthTypeType, Auth(), Public()

### Community 82 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 83 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 86 - "mail/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 88 - "authorizer/tsconfig.json"
Cohesion: 0.18
Nodes (9): exclude, extends, include, compilerOptions, esModuleInterop, extends, files, include (+1 more)

### Community 89 - "user-access/src/configuration/configuration.ts"
Cohesion: 0.23
Nodes (7): AppModule, UserModule, allConfigs, configSchema, Env, getEnv, validateEnv

### Community 90 - "@nestjs/common"
Cohesion: 0.15
Nodes (8): InvoiceController, InvoicePdfController, RequestParams, TcpLoggingInterceptor, InvoiceResponseDto, TcpResponse, TcpSuccess(), ProductTcpResponse

### Community 91 - "interfaces/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 92 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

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

### Community 102 - "compilerOptions"
Cohesion: 0.25
Nodes (8): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types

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

### Community 108 - "ProductController"
Cohesion: 0.18
Nodes (3): ProductController, ProcessId, getProcessId()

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

### Community 116 - "bff/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.22
Nodes (15): ThrottleGroup(), KEYCLOAK, CREATE_USER, PDF_GENERATOR, CREATE_INVOICE_PDF, TCP_REQUEST_MESSAGE, ProductResponseDto, ResponseDto (+7 more)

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

### Community 122 - "bff/src/configuration/env.config.ts"
Cohesion: 0.09
Nodes (24): allConfigs, configSchema, Env, getEnv, optionalPositiveInt, validateEnv, AppModule, allConfigs (+16 more)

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
Cohesion: 0.25
Nodes (7): compilerOptions, module, moduleResolution, outDir, types, extends, include

### Community 127 - "product/src/app/modules/product/product.module.ts"
Cohesion: 0.32
Nodes (5): ProductModule, TypeOrmEnv, typeOrmEnvSchema, TypeOrmProvider, @nestjs/typeorm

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

### Community 133 - "ERROR_CODE"
Cohesion: 0.14
Nodes (14): ERROR_CODE, AUTH_INVALID_CREDENTIALS, AUTH_INVALID_TOKEN, AUTH_INVALID_TOKEN_STRUCTURE, AUTH_PERMISSION_DENIED, AUTH_TOKEN_INVALID_FORMAT, AUTH_TOKEN_REQUIRED, INVOICE_CAN_NOT_BE_SENT (+6 more)

### Community 141 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 145 - "guards/project.json"
Cohesion: 0.18
Nodes (10): name, passWithNoTests, projectType, $schema, sourceRoot, tags, // targets, lint (+2 more)

### Community 146 - "interceptors/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 147 - "UserGuard"
Cohesion: 0.19
Nodes (5): UserGuard, AuthorizerService, getAccessToken(), setUserData(), parseToken()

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

### Community 155 - "user.guard.ts"
Cohesion: 0.20
Nodes (8): MetadataKeys, PROCESS_ID, START_TIME, USER_DATA, LoggerMiddleware, stringifyForLog(), express, rxjs

### Community 158 - "AUTHORIZER"
Cohesion: 0.67
Nodes (3): AUTHORIZER, LOGIN, VERIFY_USER_TOKEN

### Community 159 - "user.repo.ts"
Cohesion: 0.13
Nodes (11): UserRepo, COLLECTIONS, INVOICE, ROLE, SAGA, USER, UserTcpResponse, CreateUser (+3 more)

### Community 161 - "devDependencies"
Cohesion: 0.06
Nodes (31): devDependencies, husky@^9.1.7, jest-environment-node@~30.5.2, jest-util@~30.5.1, lint-staged@^17.6.0, @nestjs/config@^12.0.1, @nestjs/swagger@^12.0.2, @nx/js@23.3.0 (+23 more)

### Community 167 - "MEDIA"
Cohesion: 0.67
Nodes (3): MEDIA, DESTROY_FILE, UPLOAD_FILE

### Community 168 - "redis"
Cohesion: 0.29
Nodes (7): container_name, image, networks, ports, restart, volumes, redis

### Community 169 - "redis-insight"
Cohesion: 0.29
Nodes (7): container_name, depends_on, image, networks, ports, volumes, redis-insight

### Community 170 - "PRODUCT"
Cohesion: 0.67
Nodes (3): PRODUCT, CREATE, GET_LIST

### Community 171 - "middlewares/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 172 - "tsconfig.base.json"
Cohesion: 0.18
Nodes (8): extends, files, include, extends, include, references, compileOnSave, exclude

### Community 174 - "seed.js"
Cohesion: 0.32
Nodes (6): bootstrap(), fs, mapData(), { MongoClient, ObjectId }, path, processFile()

### Community 175 - "copy-workspace-modules"
Cohesion: 0.25
Nodes (8): cache, dependsOn, executor, options, outputs, buildTarget, options, copy-workspace-modules

### Community 176 - "ref_path"
Cohesion: 0.33
Nodes (4): ejs@^7.0.2, puppeteer@^25.18.1, ejs, puppeteer

### Community 177 - "authorizer-response.interface.ts"
Cohesion: 0.33
Nodes (5): authorizedMetadataSchema, AuthorizeResponseDto, authorizeResponseSchema, LoginTcpResponse, userSchema

### Community 184 - "USER"
Cohesion: 0.50
Nodes (4): USER, CREATE, GET_ALL, GET_BY_USER_ID

### Community 185 - "product/project.json"
Cohesion: 0.33
Nodes (5): name, projectType, $schema, sourceRoot, tags

### Community 188 - "saga-orchestration/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 195 - "@nx/webpack"
Cohesion: 0.18
Nodes (8): { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, @nx/webpack@23.3.0, @nx/webpack

### Community 196 - "prune-lockfile"
Cohesion: 0.33
Nodes (6): cache, dependsOn, executor, inputs, outputs, prune-lockfile

### Community 197 - "product.entity.ts"
Cohesion: 0.19
Nodes (4): env, BaseEntity, typeorm, typeorm-naming-strategies

### Community 220 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{js,jsx,ts,tsx}, *.{md,json,yml,yaml,html}

## Knowledge Gaps
- **102 isolated node(s):** `PROCESS_ID`, `START_TIME`, `USER_DATA`, `PRODUCT_ALREADY_EXISTS`, `USER_ALREADY_EXISTS` (+97 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1725 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `bff/src/app/app.module.ts` to `package.json`, `user.service.ts`, `@nestjs/common`, `cloudinary.service.ts`, `base.config.ts`, `UserGuard`, `user-grpc.controller.ts`, `mongo.config.ts`, `dependencies`, `AuthorizerService`, `user.guard.ts`, `SagaRepo`, `user.repo.ts`, `role.repo.ts`, `PERMISSION`, `ref_path`, `lib/throttler.config.ts`, `invoice.service.ts`, `mail.service.ts`, `invoice/mappers/index.ts`, `pdf-generator/src/app/modules/invoice/invoice.module.ts`, `product/src/configuration/env.config.ts`, `KeycloakHttpService`, `.create`, `product.integration.spec.ts`, `user-access/src/configuration/configuration.ts`, `@nestjs/common`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`, `bff/src/configuration/env.config.ts`, `product/src/app/modules/product/product.module.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `PROCESS_ID`, `START_TIME`, `USER_DATA` to the rest of the system?**
  _102 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.04994192799070848 - nodes in this community are weakly interconnected._
- **Why does `ProcessId` connect `ProductController` to `.stripe`, `ProductController`, `AuthorizerController`, `user.service.ts`, `.create`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`, `ProcessId`, `@nestjs/common`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `invoice/src/app/modules/invoice/controllers/invoice.controller.ts` to `AuthorizerController`, `package.json`, `cloudinary.service.ts`, `base.config.ts`, `mongo.config.ts`, `dependencies`, `SagaRepo`, `user.repo.ts`, `role.repo.ts`, `bff/src/app/app.module.ts`, `lib/throttler.config.ts`, `authorizer-response.interface.ts`, `invoice.service.ts`, `mail.service.ts`, `product/src/configuration/env.config.ts`, `KeycloakHttpService`, `user-access/src/configuration/configuration.ts`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`, `bff/src/configuration/env.config.ts`, `product/src/app/modules/product/product.module.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._