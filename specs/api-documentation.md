# API documentation

## Goal

A reader learns what every Mediateka endpoint accepts and returns, and how it
fails, from an OpenAPI description in `docs/openapi.yaml` and a read-only
Swagger UI page served by the API itself. The description stays in step with
the code.

## Behaviour

Done when:

- `GET /docs` serves a Swagger UI page that renders `docs/openapi.yaml`.
- `GET /docs/openapi.yaml` returns the raw description.
- Both work without signing in and in every environment (`development`,
  `test`, `production`).
- The page loads entirely from the API itself, with no requests to external
  sites, so it works without internet access.
- The page is read-only: it offers no way to send requests to the API.
- The description covers every endpoint that exists today, as the code
  behaves now: `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`,
  `GET /auth/me`, `GET /media`, `POST /media`, `GET /media/{id}`,
  `PATCH /media/{id}`, `DELETE /media/{id}`.
- For each endpoint it states the parameters, the request body with its
  required fields, defaults and limits, the success status and response body,
  and whether sign-in is required.
- Sign-in is described as the `session` cookie, valid for 7 days. `/auth/me`
  and every `/media` endpoint require it; `register`, `login` and `logout` do
  not.
- The status / rating / `completedAt` rule and the list's order, status
  filter and pagination are described as current behaviour, with no marking of
  which parts the product owner has confirmed; `PRD.md` alone tracks that.
- Every success response with a body has one example: the user (`register`,
  `login`, `me`), a media item (a `completed` one shows `rating` and
  `completedAt`), and a list page with `items`, `page`, `perPage`,
  `totalItems` and `totalPages`. `204` responses (`logout`, `DELETE`) have no
  body and no example.
- Each endpoint lists the error statuses it can actually return (`400`, `401`,
  `404`, `409`), each with one example response.
- The two error body shapes are each defined once and referenced: validation
  errors `{ message, errors: { <field>: [<message>] } }`, all other errors
  `{ message }`.
- `500` and `404 Route not found` are mentioned once for the whole API, not
  per endpoint.
- All text and examples are in English; examples use realistic values (a
  title such as `"Dune"`, an email such as `user@example.com`).
- The Docs section of `CLAUDE.md` says to update `docs/openapi.yaml` in the
  same change whenever an endpoint's request, response or errors change.
- `npm run lint`, `npm run typecheck` and `npm run format:check` pass.
- A manual check on a running server confirms: `/docs` and `/docs/` show all
  nine endpoints; the page offers no way to send a request; the page loads
  with internet access off; `/docs/openapi.yaml` returns the description;
  `/docs/anything` returns `404 Route not found`.

## Edge cases

- `/docs` and `/docs/openapi.yaml` are absent from the description itself.
- `GET /docs/` (trailing slash) serves the same page as `GET /docs`.
- The page's own files under `/docs/` (`swagger-ui.css`,
  `swagger-ui-bundle.js`) return `200`.
- Any other path under `/docs/` returns the usual
  `404 { "message": "Route not found" }`.
- Unknown query parameters on `GET /media` are documented as ignored; unknown
  body fields are documented as a `400`.
- A rating sent for an item that is not `completed`, and an empty `PATCH`
  body, are documented as `400` validation errors.
- Another user's item is documented as `404`, the same as a missing one
  (PRD rule 1).

## Out of scope

- Sorting by rating and filtering by type: they enter the description with
  their own roadmap tasks.
- Generating the description from the Zod schemas; it is written by hand.
- Automated checks that the description matches the code or is valid OpenAPI,
  and automated tests for the `/docs` routes.
- API versioning, documentation in more than one language, and custom styling
  of the page.

## Open questions

None.
