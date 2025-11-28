# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Hono-based Node.js REST API** built with TypeScript using the **@vez/ignis** framework. It's a minimal starter application that demonstrates a controller-based architecture for building HTTP endpoints.

- **Runtime**: Bun (fast JavaScript runtime and package manager)
- **Framework**: Hono 4.x for HTTP routing (compatible with ignis framework)
- **Language**: TypeScript 5.9.x with ES2022 target
- **Architecture**: Controller-based with dependency injection (via @vez/ignis)

## Development Commands

### Setup
```sh
bun install
```

### Running the Application
```sh
bun run dev          # Hot-reload development mode
bun run start        # Production mode
```

The application starts on `http://localhost:3000` by default (configurable via PORT env var).

### Linting & Code Quality
```sh
bunx eslint .                      # Run ESLint checks
bunx eslint . --fix                # Auto-fix ESLint issues
bunx prettier --write .            # Format code with Prettier
bunx prettier --check .            # Check formatting without modifying
```

The project uses `@minimaltech/eslint-node` for linting with strict TypeScript rules (though `@typescript-eslint/no-explicit-any` is disabled in eslint.config.mjs).

## Architecture & Structure

### Directory Layout
```
src/
├── index.ts                 # Entry point - bootstraps the application
├── application.ts           # Application class extending BaseApplication from @vez/ignis
└── controllers/
    └── hello.controller.ts  # Example controller with GET /api/hello endpoint
```

### Key Concepts

**Application Bootstrap (src/index.ts)**
- Creates an `Application` instance configured with the app settings
- Calls `app.start()` to initialize the server
- The `Application` class is where controllers are registered

**Controller Pattern (src/application.ts & src/controllers/)**
- Controllers are registered in the `preConfigure()` method using `this.controller(ControllerClass)`
- Each controller must extend `BaseController` from @vez/ignis
- Routes are defined in the `binding()` method using `this.defineRoute()`
- Path prefix `/api` is automatically applied to all routes (configured in `appConfigs.path.base`)

**Example Controller (src/controllers/hello.controller.ts)**
- Uses `@controller({ path: '/hello' })` decorator
- Defines a GET route at `/` which maps to `/api/hello` in the full path
- Returns JSON response using Hono's response context

### Configuration

**Server Configuration (src/application.ts)**
- Host: `process.env.HOST ?? '0.0.0.0'`
- Port: `process.env.PORT ?? 3000`
- Base API Path: `/api` (strict mode enabled)

**TypeScript Configuration (tsconfig.json)**
- Extends common config from @vez/ignis
- Uses path aliases: `@/*` maps to `src/*`
- Decorator support enabled (experimentalDecorators, emitDecoratorMetadata)
- Module system: `nodenext` (modern ESM)

**Prettier Config (.prettierrc.mjs)**
- Single quotes, trailing commas, 90 char line width
- 2-space indentation, bracket spacing enabled

## Adding New Features

### To Add a New Controller
1. Create a new file in `src/controllers/my-feature.controller.ts`
2. Extend `BaseController` and use the `@controller({ path: '/path' })` decorator
3. Define routes in the `binding()` method using `this.defineRoute()`
4. Register in `src/application.ts` by adding `this.controller(MyFeatureController)` in `preConfigure()`

Example:
```typescript
@controller({ path: '/users' })
export class UserController extends BaseController {
    binding(): void {
        this.defineRoute({
            configs: { path: '/:id', method: 'get' },
            handler: (c) => c.json({ id: c.req.param('id') }),
        });
    }
}
```

### To Modify Routes
- Routes are defined in controller `binding()` methods
- Use Hono's context `c` to access request/response: `c.req.query()`, `c.req.body()`, `c.json()`
- Method types: 'get', 'post', 'put', 'delete', 'patch', etc.

## Dependencies

- **@vez/ignis**: Custom framework for dependency injection and controller-based routing (local file dependency)
- **hono**: Modern HTTP framework used by ignis
- **typescript**: Type checking
- **eslint**: Linting with @minimaltech/eslint-node preset
- **prettier**: Code formatting
- **tsconfig-paths & tsc-alias**: Support for path aliases in TypeScript

## Notes

- The project uses Bun as the runtime, so all npm scripts are run with `bun run` instead of `npm run`
- The @vez/ignis framework is a local dependency (from `/home/tuananh/WebstormProjects/ignis`), so changes to that package will affect this app
- Environment variables can be set in `.env` or at runtime
- No database or ORM is currently configured (though .env suggests PostgreSQL might be used elsewhere)
