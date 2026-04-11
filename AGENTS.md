# AGENTS.md

## Stack

- NestJS v8, TypeScript v4.3.5, Node 16+
- Package manager: **yarn** (yarn.lock present, ignore README npm references)
- ESLint + Prettier (singleQuote, trailingComma: all)

## Commands

```
yarn start:dev    # watch mode (primary dev workflow)
yarn build        # nest build -> dist/
yarn start:prod   # node dist/main
yarn test         # unit tests (jest, rootDir: src, *.spec.ts)
yarn test:e2e     # e2e tests (jest --config ./test/jest-e2e.json)
yarn lint         # eslint --fix
yarn format       # prettier --write
```

## TypeScript

- `strictNullChecks`, `noImplicitAny`, `strictBindCallApply` are all **OFF**
- `experimentalDecorators` and `emitDecoratorMetadata` are ON (required by Nest)
- Target: es2017, CommonJS modules

## Architecture

- NestJS scaffold; entry point is `src/main.ts` (port 3000)
- `src/app.module.ts` is the root module
- **Database**: MongoDB with Mongoose (@nestjs/mongoose)
  - Connection string: `process.env.MONGODB_URI` or defaults to `mongodb://localhost:27017/nofomo`
  - Database module in `src/database/database.module.ts`

## Testing

- Unit tests live alongside source in `src/` (`*.spec.ts`)
- E2E tests in `test/` with separate jest config
- Jest rootDir is `src`, so test paths are relative to src/
