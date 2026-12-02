# Graph Report - einvoice  (2026-12-02)

## Corpus Check
- 341 files · ~45,661 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 18, .proto 2, .graphify-bak 1)

## Summary
- 2797 nodes · 4314 edges · 217 communities (149 shown, 68 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6656abfe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- targets
- targets
- targets
- serve
- prune-lockfile
- invoice.repo.ts
- compilerOptions
- RoleRepo
- Common Issues
- bff-mobile/src/app/app.module.ts
- ci-poll-decide.mjs
- bff/src/app/app.module.ts
- Next.js
- lint-staged
- Monitor CI Command
- Monitor CI Command
- targets
- nx.json
- user.service.ts
- media/src/configuration/env.config.ts
- prune-lockfile
- user-grpc.controller.ts
- TCP_SERVICES
- mail.service.ts
- steps
- dependencies
- ERROR_CODE
- Nx Workspace Exploration
- compilerOptions
- ProductController
- prune-lockfile
- Status Handling by Code
- Jest
- Refactor
- Examples
- Examples
- PERMISSION
- InvoiceService
- compilerOptions
- mail.controller.ts
- Nx NestJS API Template
- bff-mobile/tsconfig.json
- migrate-oxlint/SKILL.md
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- KeycloakHttpService
- compilerOptions
- compilerOptions
- compilerOptions
- compilerOptions
- invoice/src/app/modules/invoice/invoice.module.ts
- bff/src/configuration/env.config.ts
- InvoiceController
- .create
- zod
- prune-lockfile
- pdf-generator/tsconfig.json
- .claude/CLAUDE.md
- user-access/src/app/modules/user/user.module.ts
- user.guard.ts
- compilerOptions
- invoice.repo.ts
- Steps
- invoice/tsconfig.json
- .stripe
- authorizer/tsconfig.json
- bff/tsconfig.json
- package.json
- product/tsconfig.json
- Development Guidelines
- compilerOptions
- Refinement Principles
- keycloak
- pgadmin
- seed.js
- mongodb
- Link Workspace Packages
- .oxlintrc.json
- media/src/configuration/configuration.ts
- stripe.service.ts
- user.repo.ts
- invoice.service.ts
- product/src/app/modules/product/product.module.ts
- mail/tsconfig.json
- invoice/src/app/modules/invoice/controllers/invoice.controller.ts
- ref_path
- ProductController
- PdfService
- interfaces/project.json
- .login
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
- HTTP_MESSAGE
- React Router 7 (Vite-Based)
- pipes
- General Guidelines for working with Nx
- AuthorizerService
- bff/webpack.config.js
- kafka-ui
- invoice/webpack.config.js
- env
- Redundant npm Scripts After Import
- constants
- authorizer-grpc.controller.ts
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
- user.guard.ts
- INVOICE
- nestjs-validation.md
- database.md
- targets
- Run Tests
- interfaces/README.md
- kafka
- authorizer-response.interface.ts
- guards
- AUTHORIZER
- PRODUCT
- verify-typecheck.md
- compilerOptions
- compilerOptions
- redis
- redis-insight
- filters/tsconfig.json
- decorators/tsconfig.json
- product.service.ts
- memory-graph.md
- FIX: invoice price mismatch (DB / PDF / Stripe)
- copy-workspace-modules
- AppModule
- devDependencies
- authorizer/src/app/app.module.ts
- bff-mobile/webpack.config.js
- pdf-generator/src/app/modules/invoice/invoice.module.ts
- USER
- product/project.json
- KEYCLOAK
- AppModule
- MEDIA
- PDF_GENERATOR
- webpack-dev-server@^6.1.0
- @commitlint/cli@^21.2.4
- @nestjs/testing@^12.2.0
- @nx/webpack
- prune-lockfile
- mail/webpack.config.js
- tslib@^2.8.1
- pdf-generator/webpack.config.js
- jest-environment-node@~30.5.2
- jest-util@~30.5.1
- @nx/nest@23.3.0
- @nx/node@23.3.0
- @nx/web@23.3.0
- prettier@~3.9.10
- @swc/helpers@~0.5.23
- tsconfig-paths@^4.2.0
- @types/node@^26.6.5
- @types/streamifier@^0.1.2

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 89 edges
2. `TCP_SERVICES` - 39 edges
3. `@nestjs/microservices` - 37 edges
4. `@nestjs/config` - 33 edges
5. `zod` - 33 edges
6. `PERMISSION` - 27 edges
7. `ProcessId` - 24 edges
8. `ERROR_CODE` - 22 edges
9. `TcpSuccess()` - 22 edges
10. `HTTP_MESSAGE` - 21 edges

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

## Communities (217 total, 68 thin omitted)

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
Nodes (38): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+30 more)

### Community 5 - "invoice.repo.ts"
Cohesion: 0.14
Nodes (13): RoleModule, logger, MONGO_CLIENT, MONGO_DB, COLLECTIONS, INVOICE, ROLE, USER (+5 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (32): compilerOptions, declaration, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, ignoreDeprecations, importHelpers, lib (+24 more)

### Community 7 - "RoleRepo"
Cohesion: 0.18
Nodes (4): RoleRepo, RoleService, toResponse(), Role

### Community 8 - "Common Issues"
Cohesion: 0.07
Nodes (29): Application vs Library Detection, Common Issues, Dependency Version Conflicts, Directory Conventions, ESLint Config Handling, ESLint Version Pinning (Critical), Explicit Executor Path Fixups, Frontend tsconfig Base Settings (Critical) (+21 more)

### Community 9 - "bff-mobile/src/app/app.module.ts"
Cohesion: 0.08
Nodes (27): configSchema, Env, getEnv, validateEnv, configSchema, Env, getEnv, validateEnv (+19 more)

### Community 10 - "ci-poll-decide.mjs"
Cohesion: 0.10
Nodes (25): args, backoff(), buildOutput(), categorizeTasks(), classify(), envRerunCount, expectedSha, formatMessage() (+17 more)

### Community 11 - "bff/src/app/app.module.ts"
Cohesion: 0.12
Nodes (9): AuthorizerModule, InvoiceModule, ProductModule, UserModule, WebhookModule, allConfigs, TcpProvider(), PermissionGuard (+1 more)

### Community 12 - "Next.js"
Cohesion: 0.07
Nodes (26): ESLint: Self-Contained `eslint-config-next`, Fix Order — Non-Nx Source (create-next-app), Fix Order — Nx Source (Subdirectory Import), Iteration Log, Mixed Next.js + Vite Coexistence, `next.config.js` Lint Warning, `next-env.d.ts`, Next.js (+18 more)

### Community 13 - "lint-staged"
Cohesion: 0.67
Nodes (3): lint-staged, *.{js,jsx,ts,tsx}, *.{md,json,yml,yaml,html}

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

### Community 18 - "user.service.ts"
Cohesion: 0.18
Nodes (5): UserController, createUserRequestMapping(), UserService, CreateUserRequestDto, CreateKeycloakUserTcpReq

### Community 19 - "media/src/configuration/env.config.ts"
Cohesion: 0.17
Nodes (11): AppModule, MediaModule, allConfigs, configSchema, Env, getEnv, validateEnv, CLOUDINARY_CONFIG (+3 more)

### Community 20 - "prune-lockfile"
Cohesion: 0.05
Nodes (38): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+30 more)

### Community 21 - "user-grpc.controller.ts"
Cohesion: 0.22
Nodes (7): UserGrpcController, Serialized, GrpcResponse, GrpcSuccess(), GrpcUserResponse, UserById, UserTcpResponse

### Community 22 - "TCP_SERVICES"
Cohesion: 0.16
Nodes (20): ProductModule, allConfigs, createAppConfig(), createGrpcConfig(), GRPC_CONFIG, GRPC_PROTOS, GrpcProvider(), createTcpConfig() (+12 more)

### Community 23 - "mail.service.ts"
Cohesion: 0.14
Nodes (7): MailController, MailService, TEMPLATE_DIR, ejs@^7.0.2, nodemailer@^10.6.2, ejs, nodemailer

### Community 24 - "steps"
Cohesion: 0.10
Nodes (20): jobs, main, runs-on, steps, name, on, pull_request, push (+12 more)

### Community 25 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, axios@^1.20.0, cache-manager@^7.2.9, cloudinary@^2.11.0, @grpc/grpc-js@^1.14.7, @grpc/proto-loader@^0.8.1, ioredis@^6.0.0, jsonwebtoken@^9.0.3 (+30 more)

### Community 26 - "ERROR_CODE"
Cohesion: 0.14
Nodes (14): ERROR_CODE, AUTH_INVALID_CREDENTIALS, AUTH_INVALID_TOKEN, AUTH_INVALID_TOKEN_STRUCTURE, AUTH_PERMISSION_DENIED, AUTH_TOKEN_INVALID_FORMAT, AUTH_TOKEN_REQUIRED, INVOICE_CAN_NOT_BE_SENT (+6 more)

### Community 27 - "Nx Workspace Exploration"
Cohesion: 0.10
Nodes (18): Affected Projects, Affected Projects, "Cannot find configuration for task X:target", Common Exploration Patterns, "How do I build/test/lint project X?", Listing Projects, Listing Projects, Nx Workspace Exploration (+10 more)

### Community 28 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 30 - "prune-lockfile"
Cohesion: 0.05
Nodes (38): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+30 more)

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

### Community 37 - "InvoiceService"
Cohesion: 0.16
Nodes (4): InvoiceRepo, InvoiceService, Invoice, UpdateInvoice

### Community 38 - "compilerOptions"
Cohesion: 0.05
Nodes (35): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+27 more)

### Community 39 - "mail.controller.ts"
Cohesion: 0.16
Nodes (12): AppModule, MailModule, allConfigs, configSchema, Env, getEnv, validateEnv, createMailConfig() (+4 more)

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
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 45 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 46 - "compilerOptions"
Cohesion: 0.17
Nodes (12): compilerOptions, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, noFallthroughCasesInSwitch, noImplicitAny, outDir (+4 more)

### Community 47 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 48 - "KeycloakHttpService"
Cohesion: 0.23
Nodes (6): KeycloakHttpService, KEYCLOAK_CONFIG, KeycloakConfig, CreateKeycloakUserRequest, ExchangeClientTokenResponse, ExchangeUserTokenResponse

### Community 49 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 50 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 51 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 52 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 53 - "invoice/src/app/modules/invoice/invoice.module.ts"
Cohesion: 0.11
Nodes (21): AppModule, InvoiceModule, allConfigs, configSchema, Env, getEnv, validateEnv, createConfigModule() (+13 more)

### Community 54 - "bff/src/configuration/env.config.ts"
Cohesion: 0.11
Nodes (24): configSchema, Env, getEnv, optionalPositiveInt, validateEnv, REDIS_CONFIG, RedisConfig, redisEnvSchema (+16 more)

### Community 55 - "InvoiceController"
Cohesion: 0.25
Nodes (5): InvoiceController, CreateInvoiceRequestDto, InvoiceResponseDto, SendInvoiceTcpRequest, UpdateInvoiceTcpRequest

### Community 56 - ".create"
Cohesion: 0.17
Nodes (4): InvoiceController, UserData, UpdateInvoiceRequestDto, AuthorizedMetadataDto

### Community 57 - "zod"
Cohesion: 0.11
Nodes (17): baseEntityResponseSchema, ClientRequestDto, clientRequestSchema, clientResponseSchema, createInvoiceRequestSchema, invoiceResponseSchema, ItemRequestDto, itemRequestSchema (+9 more)

### Community 58 - "prune-lockfile"
Cohesion: 0.05
Nodes (38): development, production, cache, dependsOn, executor, options, outputs, buildTarget (+30 more)

### Community 59 - "pdf-generator/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 61 - "user-access/src/app/modules/user/user.module.ts"
Cohesion: 0.12
Nodes (9): AppModule, UserModule, allConfigs, configSchema, Env, getEnv, validateEnv, mongoEnvSchema (+1 more)

### Community 62 - "user.guard.ts"
Cohesion: 0.14
Nodes (10): AUTH_TYPE_KEY, AuthType, AuthTypeType, Auth(), Public(), UserGuard, AuthorizerService, setUserData() (+2 more)

### Community 63 - "compilerOptions"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 64 - "invoice.repo.ts"
Cohesion: 0.16
Nodes (12): INVOICE_STATUS, CREATED, PAID, SENT, newDocument(), touch(), Client, clientSchema (+4 more)

### Community 65 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Discover Available Generators, 2. Match Generator to User Request, 3. Get Generator Options, 4. Read Generator Source Code, 5. Examine Existing Patterns, 6. Dry-Run to Verify File Placement, 7. Run the Generator, 8. Modify Generated Code (If Needed) (+5 more)

### Community 66 - "invoice/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 68 - "authorizer/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 69 - "bff/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 70 - "package.json"
Cohesion: 0.10
Nodes (20): @commitlint/config-conventional@^21.2.4, husky@^9.1.7, @nestjs/schematics@^12.0.10, @nx/workspace@23.3.0, ts-jest@^29.4.15, @types/ejs@^3.1.5, @types/jsonwebtoken@^9.0.10, webpack@^5.112.0 (+12 more)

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

### Community 77 - "seed.js"
Cohesion: 0.32
Nodes (6): bootstrap(), fs, mapData(), { MongoClient, ObjectId }, path, processFile()

### Community 78 - "mongodb"
Cohesion: 0.20
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, container_name, environment, image, networks, ports, restart (+2 more)

### Community 79 - "Link Workspace Packages"
Cohesion: 0.20
Nodes (9): bun, Detect Package Manager, Examples, Link Workspace Packages, Notes, npm, pnpm, Workflow (+1 more)

### Community 80 - ".oxlintrc.json"
Cohesion: 0.07
Nodes (21): extends, plugins, extends, plugins, extends, plugins, extends, plugins (+13 more)

### Community 81 - "media/src/configuration/configuration.ts"
Cohesion: 0.14
Nodes (5): CloudinaryModule, CloudinaryService, MediaController, MediaService, UploadFileTcpRequest

### Community 82 - "stripe.service.ts"
Cohesion: 0.15
Nodes (8): PaymentModule, StripeService, STRIPE_CONFIG, StripeConfig, InvoiceSentEvent, CreateCheckoutSessionRequest, stripe@^23.2.0, stripe

### Community 84 - "invoice.service.ts"
Cohesion: 0.26
Nodes (7): createCheckoutSessionMapping(), invoiceRequestMapping(), round2(), `apps/invoice/src/app/modules/invoice/mappers/index.ts`, Vấn đề, QUEUE_TOPICS, INVOICE_SENT

### Community 85 - "product/src/app/modules/product/product.module.ts"
Cohesion: 0.06
Nodes (16): ProductModule, ProductRepo, ProductService, getEnv, env, CreateProductTable1795442104441, Migrations (TypeORM / PostgreSQL), TypeOrmProvider (+8 more)

### Community 86 - "mail/tsconfig.json"
Cohesion: 0.07
Nodes (24): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, outDir, target, types (+16 more)

### Community 87 - "invoice/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.34
Nodes (6): TCP_REQUEST_MESSAGE, RequestParams, TcpLoggingInterceptor, TcpResponse, TcpSuccess(), @nestjs/common

### Community 88 - "ref_path"
Cohesion: 0.29
Nodes (4): { join }, { NxAppWebpackPlugin }, puppeteer@^25.18.1, puppeteer

### Community 91 - "interfaces/project.json"
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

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
Cohesion: 0.25
Nodes (7): name, projectType, $schema, sourceRoot, tags, targets, lint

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

### Community 108 - "TCP_SERVICES"
Cohesion: 0.23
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
Cohesion: 0.29
Nodes (6): name, projectType, $schema, sourceRoot, tags, // targets

### Community 115 - "entities/project.json"
Cohesion: 0.29
Nodes (6): name, projectType, $schema, sourceRoot, tags, // targets

### Community 116 - "bff/src/app/modules/invoice/controllers/invoice.controller.ts"
Cohesion: 0.23
Nodes (13): ThrottleGroup(), ProcessId, ExceptionInterceptor, ProductResponseDto, ResponseDto, ResponseSchema, RequestSchema, TCPRequestDto (+5 more)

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

### Community 122 - "HTTP_MESSAGE"
Cohesion: 0.14
Nodes (14): HTTP_MESSAGE, BAD_REQUEST, CREATED, DELETED, FAILED, FORBIDDEN, INTERNAL_SERVER_ERROR, NOT_FOUND (+6 more)

### Community 123 - "React Router 7 (Vite-Based)"
Cohesion: 0.40
Nodes (5): Build Output, Generated Types Directory, React Router 7 (Vite-Based), Targets, tsconfig Notes

### Community 124 - "pipes"
Cohesion: 0.40
Nodes (4): 5. Integrations & Business Rules, 6. Security, 7. Before Completing Tasks, pipes

### Community 125 - "General Guidelines for working with Nx"
Cohesion: 0.50
Nodes (3): General Guidelines for working with Nx, Scaffolding & Generators, When to use nx_docs

### Community 126 - "AuthorizerService"
Cohesion: 0.11
Nodes (7): AuthorizerController, AuthorizerService, LoginRequestDto, loginRequestSchema, LoginResponseDto, loginResponseSchema, UserAccessService

### Community 128 - "kafka-ui"
Cohesion: 0.29
Nodes (7): container_name, depends_on, environment, image, networks, ports, kafka-ui

### Community 130 - "env"
Cohesion: 0.22
Nodes (11): TS_NODE_BASEURL, TS_NODE_PROJECT, options, executor, options, executor, options, command (+3 more)

### Community 131 - "Redundant npm Scripts After Import"
Cohesion: 0.50
Nodes (4): React Router 7 — Keep ALL scripts, Redundant npm Scripts After Import, Standalone Vite App (`create-vite`), TanStack Start

### Community 133 - "authorizer-grpc.controller.ts"
Cohesion: 0.33
Nodes (3): AuthorizerGrpcController, VerifyUserTokenRequest, VerifyUserTokenResponse

### Community 141 - "compilerOptions"
Cohesion: 0.07
Nodes (27): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+19 more)

### Community 145 - "guards/project.json"
Cohesion: 0.29
Nodes (6): name, projectType, $schema, sourceRoot, tags, // targets

### Community 147 - "user.guard.ts"
Cohesion: 0.11
Nodes (14): MetadataKeys, PROCESS_ID, START_TIME, USER_DATA, Permissions, AllExceptionFilter, AuthorizeResponseWire, LoggerMiddleware (+6 more)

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

### Community 155 - "authorizer-response.interface.ts"
Cohesion: 0.19
Nodes (10): ROLE, ACCOUNTANT, ADMINISTRATOR, authorizedMetadataSchema, AuthorizeResponseDto, authorizeResponseSchema, LoginTcpResponse, CreateRole (+2 more)

### Community 158 - "AUTHORIZER"
Cohesion: 0.67
Nodes (3): AUTHORIZER, LOGIN, VERIFY_USER_TOKEN

### Community 159 - "PRODUCT"
Cohesion: 0.67
Nodes (3): PRODUCT, CREATE, GET_LIST

### Community 161 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 167 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, forceConsistentCasingInFileNames, importHelpers, module, noFallthroughCasesInSwitch, noImplicitOverride, noImplicitReturns, noPropertyAccessFromIndexSignature (+1 more)

### Community 168 - "redis"
Cohesion: 0.29
Nodes (7): container_name, image, networks, ports, restart, volumes, redis

### Community 169 - "redis-insight"
Cohesion: 0.29
Nodes (7): container_name, depends_on, image, networks, ports, volumes, redis-insight

### Community 170 - "filters/tsconfig.json"
Cohesion: 0.25
Nodes (6): extends, files, include, extends, include, references

### Community 171 - "decorators/tsconfig.json"
Cohesion: 0.18
Nodes (8): extends, files, include, extends, include, references, compileOnSave, exclude

### Community 172 - "product.service.ts"
Cohesion: 0.22
Nodes (3): ProductController, CreateProductRequestDto, ProductTcpResponse

### Community 174 - "FIX: invoice price mismatch (DB / PDF / Stripe)"
Cohesion: 0.33
Nodes (5): `apps/pdf-generator/.../invoice-pdf.service.ts`, Chưa làm, FIX: invoice price mismatch (DB / PDF / Stripe), Lưu ý, Đã sửa

### Community 175 - "copy-workspace-modules"
Cohesion: 0.20
Nodes (10): cache, dependsOn, executor, options, outputs, buildTarget, runBuildTargetDependencies, options (+2 more)

### Community 177 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, lint-staged@^17.6.0, @nestjs/config@^12.0.1, @nestjs/swagger@^12.0.2, nx@23.3.0, @nx/eslint-plugin@23.3.0, @nx/js@23.3.0, @nx/oxlint@23.3.0 (+21 more)

### Community 179 - "authorizer/src/app/app.module.ts"
Cohesion: 0.14
Nodes (5): AppModule, AuthorizerModule, KeycloakController, KeycloakModule, allConfigs

### Community 183 - "pdf-generator/src/app/modules/invoice/invoice.module.ts"
Cohesion: 0.25
Nodes (3): InvoicePdfController, InvoiceModule, PdfModule

### Community 184 - "USER"
Cohesion: 0.50
Nodes (4): USER, CREATE, GET_ALL, GET_BY_USER_ID

### Community 185 - "product/project.json"
Cohesion: 0.33
Nodes (5): name, projectType, $schema, sourceRoot, tags

### Community 195 - "@nx/webpack"
Cohesion: 0.18
Nodes (8): { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, { join }, { NxAppWebpackPlugin }, @nx/webpack@23.3.0, @nx/webpack

### Community 196 - "prune-lockfile"
Cohesion: 0.33
Nodes (6): cache, dependsOn, executor, inputs, outputs, prune-lockfile

## Knowledge Gaps
- **89 isolated node(s):** `BAD_REQUEST`, `CREATED`, `DELETED`, `FAILED`, `FORBIDDEN` (+84 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1654 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `invoice/src/app/modules/invoice/controllers/invoice.controller.ts` to `authorizer-grpc.controller.ts`, `invoice.repo.ts`, `RoleRepo`, `bff-mobile/src/app/app.module.ts`, `bff/src/app/app.module.ts`, `user.service.ts`, `media/src/configuration/env.config.ts`, `user.guard.ts`, `user-grpc.controller.ts`, `TCP_SERVICES`, `mail.service.ts`, `dependencies`, `mail.controller.ts`, `product.service.ts`, `KeycloakHttpService`, `authorizer/src/app/app.module.ts`, `invoice/src/app/modules/invoice/invoice.module.ts`, `bff/src/configuration/env.config.ts`, `pdf-generator/src/app/modules/invoice/invoice.module.ts`, `user-access/src/app/modules/user/user.module.ts`, `user.guard.ts`, `invoice.repo.ts`, `package.json`, `media/src/configuration/configuration.ts`, `stripe.service.ts`, `invoice.service.ts`, `product/src/app/modules/product/product.module.ts`, `ref_path`, `TCP_SERVICES`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **What connects `BAD_REQUEST`, `CREATED`, `DELETED` to the rest of the system?**
  _89 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.04994192799070848 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `mail.controller.ts` to `invoice.repo.ts`, `invoice.repo.ts`, `package.json`, `bff-mobile/src/app/app.module.ts`, `bff/src/app/app.module.ts`, `media/src/configuration/env.config.ts`, `bff/src/app/modules/invoice/controllers/invoice.controller.ts`, `invoice/src/app/modules/invoice/invoice.module.ts`, `bff/src/configuration/env.config.ts`, `dependencies`, `zod`, `authorizer-response.interface.ts`, `user-access/src/app/modules/user/user.module.ts`, `AuthorizerService`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._
- **Why does `ProcessId` connect `bff/src/app/modules/invoice/controllers/invoice.controller.ts` to `.stripe`, `.create`, `user.service.ts`, `user.guard.ts`, `InvoiceController`, `invoice/src/app/modules/invoice/controllers/invoice.controller.ts`, `.create`, `ProductController`, `.login`, `ProductController`, `AuthorizerService`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `targets` be split into smaller, more focused modules?**
  _Cohesion score 0.05121951219512195 - nodes in this community are weakly interconnected._