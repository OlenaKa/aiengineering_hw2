# mediateka-api

Node runs `src/*.ts` directly; there is no build step, and `tsc` only
type-checks.

## Docs

- Read `PRD.md` before changing what `/media` or `/auth` accept or return, or
  before settling one of its open questions.
- Read `ROADMAP.md` before picking up the next task or adding a planned one.
- Read the feature's spec in `specs/` before implementing or changing that
  feature.
- Update `docs/openapi.yaml` in the same change whenever an endpoint's
  request, response or errors change.

## Checks

Run all three after every change:

- `npm run lint`
- `npm run typecheck`
- `npm run format:check` — covers Markdown too, including this file.

## Reuse before writing new code

- `validate` (`src/middleware/validate.ts`): parsed query and params land in
  `res.locals.query` / `res.locals.params`; type them like `QueryLocals` /
  `ParamsLocals` in `src/media/media.controller.ts`.
- Auth: `src/middleware/authenticate.ts` owns the session cookie and the
  current user (`authenticate`, `getAuthUser`).
- `applyCompletionRule` (`src/media/completion-rule.ts`) is the single source
  of the status / rating / `completedAt` rule; every write of status or rating
  goes through it.
- `errorHandler` shapes every error response: throw `createError` from
  `http-errors`, or a `ZodError` with `path: ["field"]` for a business-rule
  failure, as `applyCompletionRule` does.
- New env variables go into `envSchema` (`src/config/env.ts`) and
  `.env.example`.
- Schemas live in `src/<feature>/<feature>.schema.ts`; extend them. Build enums
  from `generated/prisma/enums.ts`.

## Conventions

- Feature folder: `*.router.ts` → thin `*.controller.ts` → `*.service.ts`
  (Prisma, throws `http-errors`) and `*.schema.ts`, with `*.test.ts` beside
  them.
- Bodies use `z.strictObject`; query and params use `z.object`, so unknown
  query parameters are ignored.
- Every media query filters by `userId` (PRD rule 1).

## Pitfalls

- `generated/prisma` is gitignored and built by `prisma generate`; after a
  change to `prisma/schema.prisma` it is stale until regenerated.
- The rating range lives only in Zod; the database has no CHECK constraint, so
  direct Prisma writes such as `prisma/seed.ts` bypass it.
