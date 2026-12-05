# CLAUDE.md

## Project Overview

**eInvoice** is an electronic invoice management system built with NestJS and Nx monorepo architecture.

### Core Features

1. **Invoice Management:** Create and manage invoices in MongoDB with lifecycle `CREATED → SENT → PAID`.
2. **PDF Generation:** Generate invoice PDFs using EJS and Puppeteer, with Base64 output support.
3. **Cloud Storage:** Upload PDFs to Cloudinary and store the `fileUrl` in MongoDB.
4. **Online Payment:** Create Stripe Checkout Sessions for each invoice.
5. **Async Email:** Use Kafka to send emails containing PDF attachments and payment links.
6. **Payment Webhook:** Verify Stripe webhook signatures, retrieve invoice IDs from metadata, and update invoice status to `PAID`.

## Tech Stack

- **Monorepo:** Nx
- **Package Manager:** pnpm
- **Backend:** NestJS, TypeScript
- **Validation:** Zod, nestjs-zod
- **Database:** MongoDB (native `mongodb` driver) for invoices in `apps/invoice`; PostgreSQL via TypeORM for products in `apps/product`

## Development Guidelines

### 1. Terminal

- pakage manager: pnpm.
- Use Nx commands to manage and run projects.
- Before adding a cache or skip check to a script or hook (e.g. `.husky/pre-commit`), time the check against a full run. Keep the check only if it is faster; otherwise always run the full step.

### 2. Code Quality

- Always read and apply the instructions from the `code-simplifier` skill before writing, updating, or refactoring code.
- Follow existing project structure, coding conventions, and architecture.
- Prefer simple, maintainable solutions over unnecessary abstractions.
- Use TypeScript strict typing; avoid `any` whenever possible.
- Avoid duplicated code and unnecessary dependencies.
- Prioritize readability, simplicity, and maintainability over clever or overly concise code.

### 3. Topic rules and skills

- Rules in `.claude/rules/` load when matching files are touched: `nestjs-validation.md`, `database.md`, `migrations.md`, `memory-graph.md`.
- Use the `run-tests` skill to run or fix tests, and the `refactor` skill to refactor code.

### 4. Limitations

- If you lack knowledge about the question or anything related to it, ask me for more information instead of guessing

## graphify

Knowledge graph at `graphify-out/`. Details: `.claude/skills/graphify/SKILL.md`.

- Before the first grep, search or source read for a codebase question, run `graphify query "<question>"`. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for one concept. Put this rule in every subagent prompt that explores code.
- For broad navigation use `graphify-out/wiki/index.md` if it exists. Read `GRAPH_REPORT.md` only when query/path/explain are not enough.
- After modifying code, run `graphify update .`.
- A large diff to the committed `graph.json` is expected. Do not flag it as churn.

## Memory Management (MemoryGraph)

Full rules: `.claude/rules/memory-graph.md`. Read and apply them whenever you plan, design, or write code, and whenever the user adds, changes, or cancels a requirement or decision.

- **Before coding or planning:** Always call the `memorygraph` tool to retrieve the project's active decisions. Completely ignore any nodes marked as `invalidated` or `superseded`.
- **When the user changes requirements / cancels an old decision:**
  1. Locate the memory containing the old decision in `memorygraph`.
  2. You must update the status or create a replacement relationship (`SUPERSEDES` / mark as `invalidated`) for that old memory.
  3. Save the new decision into `memorygraph` as the single source of truth.
- Never reapply any logic or rules that have been marked as expired/invalidated.
- **If a `memorygraph` call hangs for more than 45 seconds:** stop waiting on it (race it against a 45s timeout, never `await` it bare alongside other reads) and rerun the code-reading step without the `memorygraph` call. Continue the task; report that `memorygraph` was skipped.
