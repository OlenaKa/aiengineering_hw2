# Sort the list by rating

## Goal

A user can view their own list (`GET /media`) ordered by rating, highest or
lowest first, to see what they rated best or worst. Without that request the
list keeps its current order, newest first.

## Behaviour

Done when:

- Without a request to sort by rating, the list is ordered newest first,
  exactly as today.
- `sort=rating` sorts the list by rating. `order=desc` sorts highest first,
  `order=asc` lowest first. Values are lowercase and case-sensitive, like
  `status`: `sort=Rating` is a `400`.
- `rating` is the only `sort` value; the default order has no name, and a
  client gets it by omitting `sort`.
- `sort=rating` with no `order` sorts highest first.
- `order` without `sort=rating` returns `400`: `order` applies only to the
  rating sort.
- Items without a rating come after every rated item, in both directions.
  Items without a rating are all `planned` and `in_progress` items and
  `completed` items that have no rating.
- Items with the same rating are ordered newest first, in both directions. So
  are the items without a rating among themselves.
- Sorting works together with the status filter and pagination: the status
  filter picks the items, the sort orders them, then the page is cut. `page`,
  `perPage`, `totalItems` and `totalPages` mean the same as today.
- An unknown `sort` or `order` value returns `400`, and the error names the
  invalid field.
- The response shape is unchanged: the same item fields and the same page
  fields.
- `PRD.md` lists sorting by rating, both directions with unrated items last,
  under Browsing, and its open question 5 no longer asks about sorting; type
  filter, title search and unknown parameters stay open there. Rule 3 is
  unchanged.

## Edge cases

- Sorting by rating with the status filter set to `planned` or `in_progress`
  returns only unrated items, so the order is newest first.
- When the user has no rated items, the whole list is newest first.
- An empty list, or a page past the last one, returns no items and the usual
  page fields, as today.
- An item that left `completed` lost its rating, so it sorts with the unrated
  items.
- Unknown query parameters are still ignored; `sort` and `order` are known
  parameters, so their `400` cases above apply.
- Another user's items never appear in the list, whatever the sort (PRD
  rule 1).

## Out of scope

- Sorting by any other field: title, completion date, update date.
- Sorting by several fields at once, chosen by the client.
- Filtering by type, which is a separate roadmap task.
- Searching by title.
- Rejecting unknown query parameters.
- Any change to the response fields.

## Open questions

None.
