# Mediateka — Product Requirements

## Product

Mediateka is a personal media log. A user keeps their own list of books,
movies, series and games and tracks what they plan to start, what they are in
the middle of, and what they have finished, with a rating for finished items.

It is a REST API only; there is no frontend.

## Users

One account is one person managing their own list. There is no sharing, no
teams and no roles.

## Features

- **Account:** register with email and password (signs the user in), log in,
  log out, read the current user. Sign-in is a session cookie valid for 7 days.
- **Media items:** add, view, edit and delete items. An item has a title, a
  type (book, movie, series, game), a status (planned, in progress,
  completed), a rating and a completion date.
- **Browsing:** list one's own items newest first, filter by status and by
  one type, paginate. Optionally sort by rating, highest or lowest first, with
  unrated items last.

## Business rules

Confirmed by the product owner:

1. **Privacy.** Users never see each other's items. Another user's item
   behaves as if it does not exist (404).
2. **Rating.** A rating is a whole number from 1 to 5, and only completed items
   have one.
3. **Scope.** There are no other product rules or features.

Current behaviour taken from the code. It is not confirmed as a product rule;
keep it unless the product owner decides otherwise. Each rule names the code it
comes from; line numbers are as of 2026-12-19 and drift as the code changes.

- A new item is `planned` unless a status is given.
  (`src/media/media.schema.ts:14`, `src/media/completion-rule.ts:20`)
- The server sets the completion date when an item first becomes completed
  (`src/media/completion-rule.ts:43`) and keeps it while the item stays
  completed (`src/media/completion-rule.ts:35-41`). Leaving `completed` clears
  both the rating and the completion date
  (`src/media/completion-rule.ts:22-33`).
- A rating is optional on a completed item. (`src/media/media.schema.ts:15`,
  `src/media/media.schema.ts:23`, `src/media/completion-rule.ts:43`)
- Title: 1–100 characters after trimming (`src/media/media.schema.ts:7`).
  Password: at least 8 characters (`src/auth/auth.schema.ts:7`). Email: unique
  (`prisma/schema.prisma:26`, `src/auth/auth.service.ts:47-53`), compared in
  lower case (`src/auth/auth.schema.ts:3`).
- List page size: 20 by default, at most 100. (`src/media/media.schema.ts:41`)

## Open questions

Unanswered by the product owner; the current behaviour is noted in brackets.

1. Is a rating required for a completed item, and can it be removed once set?
   [Optional; cannot be removed, only changed.]
2. Should the completion date be erased when an item leaves `completed`?
   [Yes.]
3. Can the user set or backdate the completion date, and may it be in the
   future? [No; the server sets it.]
4. Are two items with the same title and type allowed? If not, is the
   comparison case-sensitive? [Allowed.]
5. Does the list need a title search? Should unknown query parameters be
   rejected? [No search; unknown parameters are ignored.]
6. Should logging in end older sessions, or limit their number? Are password
   change, account deletion or login rate limiting needed? [None exist.]
7. Are the limits (title 100, password 8, page size 100) product requirements?
   Is there a cap on items per user? [Code defaults; no cap.]
8. What verification is expected before a change is accepted? [Not decided.]
