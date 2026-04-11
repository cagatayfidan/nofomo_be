# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
yarn start:dev        # Watch mode (primary workflow)
yarn start:debug      # Debug mode with watch

# Build & Production
yarn build            # Compile to dist/
yarn start:prod       # Run compiled output

# Testing
yarn test             # Unit tests (*.spec.ts in src/)
yarn test:watch       # Watch mode
yarn test:cov         # Coverage report
yarn test:e2e         # E2E tests (test/*.e2e-spec.ts)

# Single test file
yarn test -- --testPathPattern=app.controller

# Code Quality
yarn lint             # ESLint with auto-fix
yarn format           # Prettier
```

## Architecture

NestJS v8 TypeScript backend. Entry point: `src/main.ts` (port 3000).

**Module pattern:** Each feature is a NestJS module (`*.module.ts`) that declares controllers and providers. Add new features by generating modules under `src/`:
- `*.module.ts` — wires together controllers and services
- `*.controller.ts` — HTTP route handlers
- `*.service.ts` — business logic (injectable)
- `*.spec.ts` — unit tests co-located with source

**Current state:** Fresh scaffold. Root module (`AppModule`) contains only `AppController` + `AppService`. No database, auth, or business logic implemented yet.

## TypeScript Config

Strict null checks and implicit any are **OFF** (`tsconfig.json`). Decorators and metadata reflection are enabled (required by NestJS). Target: `es2017`, module system: `CommonJS`, output: `dist/`.

## Code Style

- Single quotes, trailing commas (Prettier)
- ESLint: `no-explicit-any` disabled, `explicit-function-return-type` disabled
- NestJS file naming: `feature.controller.ts`, `feature.service.ts`, `feature.module.ts`, `feature.spec.ts`
