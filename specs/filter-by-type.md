# Filter the list by type

## Goal

A user can narrow their own list (`GET /media`) to one type (books, movies,
series or games) to see only that kind of item. Without that request the list
keeps showing every type, as today.

## Behaviour

Done when:

- Without `type`, the list contains items of every type, exactly as today.
- `type` takes one of `book`, `movie`, `series`, `game`, and the list contains
  only items of that type.
- Values are lowercase and case-sensitive, like `status`: `type=Book` is a
  `400`.
- An unknown value (`type=podcast`) or an empty value (`type=`) returns `400`.
- A repeated parameter (`type=book&type=game`) returns `400`: one request
  filters by one type.
- Every `400` above names `type` as the invalid field.
- `type` and `status` combine: `type=book&status=completed` returns only
  completed books.
- The filters pick the items, `sort=rating` orders them, then the page is cut.
  `page`, `perPage`, `totalItems` and `totalPages` mean the same as today and
  count only the items that match the filters.
- The response shape is unchanged: the same item fields and the same page
  fields.
- `PRD.md` lists the type filter under Browsing: one type per request,
  combinable with the status filter. Its open question 5 no longer asks about a
  type filter; title search and unknown parameters stay open there. Rule 3 is
  unchanged.

## Edge cases

- When no item matches the filters, the list is empty with the usual page
  fields, not an error. The same holds for a page past the last one.
- Unknown query parameters are still ignored; `type` is a known parameter, so
  its `400` cases above apply.
- An item whose type was changed appears under its new type only.
- Another user's items never appear in the list, whatever the type (PRD
  rule 1).

## Out of scope

- Filtering by several types at once, or excluding a type.
- Searching by title.
- Rejecting unknown query parameters.
- Any change to the response fields, such as counts per type.
- Adding, renaming or removing types.

## Open questions

None.
