# Graph Report - einvoice  (2026-12-03)

## Corpus Check
- 354 files · ~47,401 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 18, .proto 2, .graphify-bak 1)

## Summary
- 2934 nodes · 4551 edges · 219 communities (157 shown, 62 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c066dcc4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- targets
- targets
- targets
- serve
- prune-lockfile
- .login
- compilerOptions
- RoleRepo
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
- authorizer-response.interface.ts
- MongoModule
- invoice.repo.ts
- steps
- dependencies
- AuthorizerService
- Nx Workspace Exploration
- compilerOptions
- compilerOptions
- prune-lockfile
- Status Handling by Code
- Jest
- Refactor
- Examples
- Examples
- PERMISSION
- compilerOptions
- compilerOptions
- bff/src/configuration/env.config.ts
- Nx NestJS API Template
- bff-mobile/tsconfig.json
- migrate-oxlint/SKILL.md
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- MetadataKeys
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- Invoice
- HTTP_MESSAGE
- tsconfig.base.json
- ProcessId
- kafka.config.ts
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
- authorizer/tsconfig.json
- compilerOptions
- authorizer.service.ts
- product/tsconfig.json
- Development Guidelines
- compilerOptions
- Refinement Principles
- keycloak
- pgadmin
- compilerOptions
- mongodb
- Link Workspace Packages
- .oxlintrc.json
- .create
- invoice/src/app/modules/invoice/invoice.module.ts
- middlewares/tsconfig.json
- ProductController
- product/src/app/modules/product/product.module.ts
- mail/tsconfig.json
- authorizer/src/configuration/configuration.ts
- compilerOptions
- user-access/src/configuration/configuration.ts
- invoice/src/app/modules/invoice/controllers/invoice.controller.ts
- interfaces/project.json
- lib/throttler.config.ts
- user-access/tsconfig.json
- Commands
- ci-state-update.mjs
- TURBOREPO.md
- Fix Orders
- configuration/project.json
- constants/project.json
- filters/project.json
- interceptors/project.json
- pipes/tsconfig.json
- middlewares/project.json
- pipes/project.json
- schemas/project.json
- utils/project.json
- allowBuilds
- TCP_SERVICES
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
- bff/src/app/app.module.ts
- React Router 7 (Vite-Based)
- pipes
- General Guidelines for working with Nx
- permission.guard.ts
- zod
- kafka-ui
- interceptors/tsconfig.json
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
- UserGuard
- INVOICE
- nestjs-validation.md
- database.md
- targets
- Run Tests
- interfaces/README.md
- kafka
- MetadataKeys
- guards
- SagaRepo
- invoice.schema.ts
- verify-typecheck.md
- package.json
- MailService
- redis
- redis-insight
- CreateProductTable1795442104441
- .generateInvoicePdf
- TcpResponse
- memory-graph.md
- copy-workspace-modules
- compilerOptions
- user.guard.ts
- compilerOptions
- USER
- product/project.json
- saga-orchestration/project.json
- PRODUCT
- SAGA_STATUS
- SEND_INVOICE_STEP
- ref_path
- prune-lockfile
- seed.js
- saga-orchestration/README.md
- .createUser
- MEDIA
- ProductController
- AUTHORIZER
- pdf.service.ts
- bff/webpack.config.js
- invoice/webpack.config.js
- product/webpack.config.js
- lint-staged

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 93 edges
2. `TCP_SERVICES` - 39 edges
3. `@nestjs/microservices` - 37 edges
4. `zod` - 34 edges
5. `@nestjs/config` - 33 edges
6. `PERMISSION` - 27 edges
7. `ProcessId` - 24 edges
8. `TcpSuccess()` - 23 edges
9. `ERROR_CODE` - 22 edges
10. `HTTP_MESSAGE` - 22 edges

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

## Communities (219 total, 62 thin omitted)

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
Cohesion: 0.20
Nodes (10): development, production, buildTarget, buildTarget, configurations, continuous, defaultConfiguration, dependsOn (+2 more)

### Community 4 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, ignoreDeprecations, importHelpers, lib (+25 more)

### Community 7 - "RoleRepo"
Cohesion: 0.17
Nodes (7): RoleRepo, RoleService, ROLE, ACCOUNTANT, ADMINISTRATOR, toResponse(), Role

### Community 8 - "Common Issues"
Cohesion: 0.07
Nodes (29): Application vs Library Detection, Common Issues, Dependency Version Conflicts, Directory Conventions, ESLint Config Handling, ESLint Version Pinning (Critical), Explicit Executor Path Fixups, Frontend tsconfig Base Settings (Critical) (+21 more)

### Community 9 - "user.service.ts"
Cohesion: 0.06
Nodes (21): AuthorizerGrpcController, UserController, UserGrpcController, createUserRequestMapping(), UserRepo, UserService, Serialized, CreateUserRequestDto (+13 more)

### Community 10 - "ci-poll-decide.mjs"
Cohesion: 0.10
Nodes (25): args, backoff(), buildOutput(), categorizeTasks(), classify(), envRerunCount, expectedSha, formatMessage() (+17 more)

### Community 11 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+8 more)

### Community 12 - "Next.js"
Cohesion: 0.07
Nodes (26): ESLint: Self-Contained `eslint-config-next`, Fix Order — Non-Nx Source (create-next-app), Fix Order — Nx Source (Subdirectory Import), Iteration Log, Mixed Next.js + Vite Coexistence, `next.config.js` Lint Warning, `next-env.d.ts`, Next.js (+18 more)

### Community 13 - "@nestjs/common"
Cohesion: 0.19
Nodes (15): createAppConfig(), createGrpcConfig(), createStripeConfig(), createTcpConfig(), TCP_CONFIG, TcpConfig, TcpProvider(), TCP_SERVICES (+7 more)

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
Cohesion: 0.14
Nodes (8): SendInvoiceSagaContext, CloudinaryModule, CloudinaryService, MediaController, MediaModule, MediaService, UploadFileTcpRequest, UploadFileTcpResponse

### Community 19 - "base.config.ts"
Cohesion: 0.06
Nodes (35): configSchema, Env, getEnv, validateEnv, AppModule, allConfigs, configSchema, Env (+27 more)

### Community 20 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 21 - "authorizer-response.interface.ts"
Cohesion: 0.22
Nodes (8): authorizedMetadataSchema, AuthorizeResponseDto, authorizeResponseSchema, LoginTcpResponse, CreateRole, roleSchema, UpdateRole, userSchema

### Community 23 - "invoice.repo.ts"
Cohesion: 0.16
Nodes (12): logger, MONGO_CLIENT, MONGO_DB, INVOICE_STATUS, CREATED, PAID, SENT, COLLECTIONS (+4 more)

### Community 24 - "steps"
Cohesion: 0.10
Nodes (20): jobs, main, runs-on, steps, name, on, pull_request, push (+12 more)

### Community 25 - "dependencies"
Cohesion: 0.04
Nodes (46): dependencies, axios@^1.20.0, cache-manager@^7.2.9, cloudinary@^2.11.0, express@^5.3.0, @grpc/grpc-js@^1.14.7, @grpc/proto-loader@^0.8.1, ioredis@^6.0.0 (+38 more)

### Community 26 - "AuthorizerService"
Cohesion: 0.16
Nodes (3): AuthorizerController, AuthorizerService, UserAccessService

### Community 27 - "Nx Workspace Exploration"
Cohesion: 0.10
Nodes (18): Affected Projects, Affected Projects, "Cannot find configuration for task X:target", Common Exploration Patterns, "How do I build/test/lint project X?", Listing Projects, Listing Projects, Nx Workspace Exploration (+10 more)

### Community 28 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 29 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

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

### Community 36 - "PERMISSION"
Cohesion: 0.09
Nodes (22): PERMISSION, INVOICE_CREATE, INVOICE_DELETE, INVOICE_GET_ALL, INVOICE_GET_BY_ID, INVOICE_SEND, INVOICE_UPDATE, PRODUCT_CREATE (+14 more)

### Community 37 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 38 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 39 - "bff/src/configuration/env.config.ts"
Cohesion: 0.15
Nodes (14): configSchema, Env, getEnv, optionalPositiveInt, validateEnv, REDIS_CONFIG, RedisConfig, redisEnvSchema (+6 more)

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
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 48 - "MetadataKeys"
Cohesion: 0.22
Nodes (4): AllExceptionFilter, LoggerMiddleware, stringifyForLog(), express

### Community 49 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 50 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 51 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 52 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 53 - "Invoice"
Cohesion: 0.10
Nodes (8): InvoiceRepo, SendInvoiceSagaSteps, InvoiceService, StripeService, touch(), CreateInvoice, Invoice, UpdateInvoice

### Community 54 - "HTTP_MESSAGE"
Cohesion: 0.14
Nodes (14): HTTP_MESSAGE, BAD_REQUEST, CREATED, DELETED, FAILED, FORBIDDEN, INTERNAL_SERVER_ERROR, NOT_FOUND (+6 more)

### Community 55 - "tsconfig.base.json"
Cohesion: 0.18
Nodes (9): exclude, extends, include, compilerOptions, esModuleInterop, extends, files, include (+1 more)

### Community 56 - "ProcessId"
Cohesion: 0.17
Nodes (4): InvoiceController, UserData, UpdateInvoiceRequestDto, AuthorizedMetadataDto

### Community 57 - "kafka.config.ts"
Cohesion: 0.16
Nodes (12): AppModule, MailModule, TEMPLATE_DIR, allConfigs, configSchema, Env, getEnv, validateEnv (+4 more)

### Community 58 - "prune-lockfile"
Cohesion: 0.05
Nodes (40): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+32 more)

### Community 59 - "pdf-generator/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 61 - "invoice/mappers/index.ts"
Cohesion: 0.14
Nodes (12): createCheckoutSessionMapping(), invoiceRequestMapping(), round2(), `apps/invoice/src/app/modules/invoice/mappers/index.ts`, `apps/pdf-generator/.../invoice-pdf.service.ts`, Chưa làm, FIX: invoice price mismatch (DB / PDF / Stripe), Lưu ý (+4 more)

### Community 62 - "pdf-generator/src/app/modules/invoice/invoice.module.ts"
Cohesion: 0.19
Nodes (4): InvoicePdfController, InvoiceModule, InvoicePdfService, PdfModule

### Community 63 - "compilerOptions"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 64 - "invoice/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.26
Nodes (5): InvoiceController, InvoiceResponseDto, TcpResponse, SendInvoiceTcpRequest, UpdateInvoiceTcpRequest

### Community 65 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Discover Available Generators, 2. Match Generator to User Request, 3. Get Generator Options, 4. Read Generator Source Code, 5. Examine Existing Patterns, 6. Dry-Run to Verify File Placement, 7. Run the Generator, 8. Modify Generated Code (If Needed) (+5 more)

### Community 66 - "invoice/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 68 - "authorizer/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 69 - "compilerOptions"
Cohesion: 0.25
Nodes (8): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types

### Community 70 - "authorizer.service.ts"
Cohesion: 0.14
Nodes (11): KeycloakHttpService, KEYCLOAK_CONFIG, KeycloakConfig, CreateKeycloakUserRequest, ExchangeClientTokenResponse, ExchangeUserTokenResponse, LoginRequestDto, loginRequestSchema (+3 more)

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

### Community 77 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+6 more)

### Community 78 - "mongodb"
Cohesion: 0.20
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, container_name, environment, image, networks, ports, restart (+2 more)

### Community 79 - "Link Workspace Packages"
Cohesion: 0.20
Nodes (9): bun, Detect Package Manager, Examples, Link Workspace Packages, Notes, npm, pnpm, Workflow (+1 more)

### Community 80 - ".oxlintrc.json"
Cohesion: 0.07
Nodes (21): extends, plugins, extends, plugins, extends, plugins, extends, plugins (+13 more)

### Community 82 - "invoice/src/app/modules/invoice/invoice.module.ts"
Cohesion: 0.07
Nodes (27): AppModule, InvoiceModule, PaymentModule, allConfigs, configSchema, Env, getEnv, validateEnv (+19 more)

### Community 83 - "middlewares/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 84 - "ProductController"
Cohesion: 0.12
Nodes (6): ProductController, CreateProductRequestDto, createProductRequestSchema, MobileProductResponseDto, mobileProductResponseSchema, productResponseSchema

### Community 85 - "product/src/app/modules/product/product.module.ts"
Cohesion: 0.09
Nodes (9): ProductModule, ProductRepo, ProductService, getEnv, env, BaseEntity, Product, @nestjs/typeorm (+1 more)

### Community 86 - "mail/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 87 - "authorizer/src/configuration/configuration.ts"
Cohesion: 0.18
Nodes (8): AppModule, AuthorizerModule, KeycloakModule, allConfigs, configSchema, Env, getEnv, validateEnv

### Community 88 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 89 - "user-access/src/configuration/configuration.ts"
Cohesion: 0.18
Nodes (8): AppModule, RoleModule, UserModule, allConfigs, configSchema, Env, getEnv, validateEnv

### Community 90 - "invoice/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.33
Nodes (8): KEYCLOAK, CREATE_USER, PDF_GENERATOR, CREATE_INVOICE_PDF, TCP_REQUEST_MESSAGE, RequestParams, TcpLoggingInterceptor, TcpSuccess()

### Community 91 - "interfaces/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 92 - "lib/throttler.config.ts"
Cohesion: 0.23
Nodes (11): groupOf(), reflector, ThrottleLimit, THROTTLER_CONFIG, ThrottlerConfig, ThrottlerProvider, THROTTLER_GROUP, AUTHORIZER (+3 more)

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

### Community 102 - "pipes/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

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

### Community 108 - "TCP_SERVICES"
Cohesion: 0.24
Nodes (18): bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap(), bootstrap() (+10 more)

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
Cohesion: 0.26
Nodes (12): ThrottleGroup(), ProcessId, ProductResponseDto, ResponseDto, ResponseSchema, RequestSchema, TCPRequestDto, sendTcpRequest() (+4 more)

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

### Community 122 - "bff/src/app/app.module.ts"
Cohesion: 0.08
Nodes (18): AppModule, ProductModule, allConfigs, AppModule, AuthorizerModule, InvoiceModule, ProductModule, UserModule (+10 more)

### Community 123 - "React Router 7 (Vite-Based)"
Cohesion: 0.40
Nodes (5): Build Output, Generated Types Directory, React Router 7 (Vite-Based), Targets, tsconfig Notes

### Community 124 - "pipes"
Cohesion: 0.40
Nodes (4): 5. Integrations & Business Rules, 6. Security, 7. Before Completing Tasks, pipes

### Community 125 - "General Guidelines for working with Nx"
Cohesion: 0.50
Nodes (3): General Guidelines for working with Nx, Scaffolding & Generators, When to use nx_docs

### Community 127 - "zod"
Cohesion: 0.14
Nodes (15): baseEntityResponseSchema, ClientRequestDto, clientRequestSchema, clientResponseSchema, CreateInvoiceRequestDto, createInvoiceRequestSchema, invoiceResponseSchema, ItemRequestDto (+7 more)

### Community 128 - "kafka-ui"
Cohesion: 0.29
Nodes (7): container_name, depends_on, environment, image, networks, ports, kafka-ui

### Community 129 - "interceptors/tsconfig.json"
Cohesion: 0.18
Nodes (8): extends, files, include, extends, include, references, compileOnSave, exclude

### Community 130 - "env"
Cohesion: 0.22
Nodes (11): TS_NODE_BASEURL, TS_NODE_PROJECT, options, executor, options, executor, options, command (+3 more)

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

### Community 147 - "UserGuard"
Cohesion: 0.24
Nodes (3): UserGuard, AuthorizerService, setUserData()

### Community 148 - "INVOICE"
Cohesion: 0.33
Nodes (6): INVOICE, CREATE, GET_LIST, MARK_PAID, SEND, UPDATE

### Community 151 - "targets"
Cohesion: 0.18
Nodes (11): executor, passWithNoTests, dependsOn, executor, targets, lint, migration-generate, prune (+3 more)

### Community 152 - "Run Tests"
Cohesion: 0.50
Nodes (3): Rules, Run Tests, Workflow

### Community 154 - "kafka"
Cohesion: 0.25
Nodes (8): container_name, environment, image, networks, ports, restart, volumes, kafka

### Community 155 - "MetadataKeys"
Cohesion: 0.23
Nodes (7): MetadataKeys, PROCESS_ID, START_TIME, USER_DATA, AuthorizeResponseWire, getAccessToken(), parseToken()

### Community 158 - "SagaRepo"
Cohesion: 0.14
Nodes (10): SAGA_TYPE, SEND_INVOICE, SagaOrchestrationModule, errorMessage(), SagaContext, SagaOrchestrationService, SagaStep, Context (+2 more)

### Community 159 - "invoice.schema.ts"
Cohesion: 0.20
Nodes (9): baseSchema, Client, clientSchema, invoiceSchema, Item, itemSchema, sagaSchema, sagaStepSchema (+1 more)

### Community 161 - "package.json"
Cohesion: 0.04
Nodes (77): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, husky@^9.1.7, jest-environment-node@~30.5.2, jest-util@~30.5.1, lint-staged@^17.6.0, @nestjs/config@^12.0.1 (+69 more)

### Community 168 - "redis"
Cohesion: 0.29
Nodes (7): container_name, image, networks, ports, restart, volumes, redis

### Community 169 - "redis-insight"
Cohesion: 0.29
Nodes (7): container_name, depends_on, image, networks, ports, volumes, redis-insight

### Community 175 - "copy-workspace-modules"
Cohesion: 0.20
Nodes (10): cache, dependsOn, executor, options, outputs, buildTarget, runBuildTargetDependencies, options (+2 more)

### Community 176 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, module, moduleResolution, outDir, types, extends, include

### Community 177 - "user.guard.ts"
Cohesion: 0.43
Nodes (4): AUTH_TYPE_KEY, AuthType, AuthTypeType, Auth()

### Community 179 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, outDir, types, extends, include, ./tsconfig.json

### Community 184 - "USER"
Cohesion: 0.50
Nodes (4): USER, CREATE, GET_ALL, GET_BY_USER_ID

### Community 185 - "product/project.json"
Cohesion: 0.33
Nodes (5): name, projectType, $schema, sourceRoot, tags

### Community 188 - "saga-orchestration/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

### Community 189 - "PRODUCT"
Cohesion: 0.67
Nodes (3): PRODUCT, CREATE, GET_LIST

### Community 190 - "SAGA_STATUS"
Cohesion: 0.29
Nodes (7): SAGA_STATUS, COMPENSATED, COMPENSATING, COMPLETED, FAILED, PENDING, RUNNING

### Community 194 - "SEND_INVOICE_STEP"
Cohesion: 0.40
Nodes (5): SEND_INVOICE_STEP, CREATE_PAYMENT, GENERATE_PDF, UPDATE_INVOICE, UPLOAD_FILE

### Community 195 - "ref_path"
Cohesion: 0.12
Nodes (14): { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin } (+6 more)

### Community 196 - "prune-lockfile"
Cohesion: 0.33
Nodes (6): cache, dependsOn, executor, inputs, outputs, prune-lockfile

### Community 199 - "seed.js"
Cohesion: 0.38
Nodes (6): bootstrap(), fs, mapData(), { MongoClient, ObjectId }, path, processFile()

### Community 210 - "MEDIA"
Cohesion: 0.67
Nodes (3): MEDIA, DESTROY_FILE, UPLOAD_FILE

### Community 212 - "AUTHORIZER"
Cohesion: 0.67
Nodes (3): AUTHORIZER, LOGIN, VERIFY_USER_TOKEN

### Community 213 - "pdf.service.ts"
Cohesion: 0.33
Nodes (4): ejs@^7.0.2, puppeteer@^25.18.1, ejs, puppeteer

### Community 220 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{js,jsx,ts,tsx}, *.{md,json,yml,yaml,html}

## Knowledge Gaps
- **105 isolated node(s):** `./tsconfig.json`, `AUTHORIZER_SERVICE`, `USER_ACCESS_SERVICE`, `AUTHORIZER_SERVICE`, `INVOICE_SERVICE` (+100 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1733 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **62 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `TCP_SERVICES` to `RoleRepo`, `user.service.ts`, `@nestjs/common`, `cloudinary.service.ts`, `base.config.ts`, `invoice.repo.ts`, `dependencies`, `MetadataKeys`, `SagaRepo`, `package.json`, `MetadataKeys`, `user.guard.ts`, `kafka.config.ts`, `invoice/mappers/index.ts`, `pdf-generator/src/app/modules/invoice/invoice.module.ts`, `authorizer.service.ts`, `invoice/src/app/modules/invoice/invoice.module.ts`, `pdf.service.ts`, `product/src/app/modules/product/product.module.ts`, `authorizer/src/configuration/configuration.ts`, `user-access/src/configuration/configuration.ts`, `invoice/src/app/modules/invoice/controllers/invoice.controller.ts`, `lib/throttler.config.ts`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`, `bff/src/app/app.module.ts`, `permission.guard.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `./tsconfig.json`, `AUTHORIZER_SERVICE`, `USER_ACCESS_SERVICE` to the rest of the system?**
  _105 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.04994192799070848 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `zod` to `user-access/src/configuration/configuration.ts`, `package.json`, `authorizer.service.ts`, `bff/src/configuration/env.config.ts`, `user.service.ts`, `invoice/src/app/modules/invoice/invoice.module.ts`, `base.config.ts`, `invoice.repo.ts`, `ProductController`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`, `authorizer/src/configuration/configuration.ts`, `authorizer-response.interface.ts`, `kafka.config.ts`, `bff/src/app/app.module.ts`, `lib/throttler.config.ts`, `dependencies`, `invoice.schema.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._
- **Why does `ProcessId` connect `bff/src/app/modules/invoice/controllers/invoice.controller.ts` to `invoice/src/app/modules/invoice/controllers/invoice.controller.ts`, `AuthorizerService`, `.stripe`, `.login`, `user.service.ts`, `.create`, `ProductController`, `ProductController`, `ProcessId`, `invoice/src/app/modules/invoice/controllers/invoice.controller.ts`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._