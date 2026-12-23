---
mr_iid: 4
---

# slugify can cap a slug at a maximum length

**Outcome:** callers can pass `{ maxLength }` to `slugify` and get a slug no longer than that limit, cut at a word boundary where possible, while calls without the option return exactly what they return today.
**Spec:** [SPEC.md](../../../specs/issue-3/SPEC.md), issue #3.

## Problem and evidence

Long titles produce long URLs. `slugify` in [src/slug.js](../../../src/slug.js) turns every word of a title into the slug, so there is no way for a caller to keep URLs short. The README describes only the single-argument call.

## In scope

- `slugify(title, { maxLength })` trims the finished slug to at most `maxLength` characters.
- When a dash falls inside the limit, the slug ends at the last dash inside the limit, so no word is cut in half.
- When no dash falls inside the limit, the slug is hard-cut at `maxLength`.
- The result never ends in a dash.
- A limit at or above the slug's length returns the full slug.
- The README documents the option and its cut rule.

## Out of scope

- Changing how a slug is produced from a title (case, accents, separator handling).
- A positional numeric second argument, or other options.
- Behaviour for zero, negative, or non-integer `maxLength`.

## Risks and unknowns

Length is measured on the finished slug, not the source title. For accented titles the two differ, and measuring the wrong one puts the result over the limit. A test with an accented title whose slug and title lengths differ settles it; the fallback is to measure the slug, which is what the spec says.

A cut placed exactly on a dash leaves a trailing dash if the slice is taken naively. A case where the character at the limit is a dash settles it; the fallback is to strip trailing dashes after cutting.

## Dependencies

None.

## Approach

Keep slug construction as it is and treat trimming as a separate step applied to the finished slug when `maxLength` is given. The second argument is an options object so it stays readable at call sites and leaves room for other options later; a positional number was rejected for that reason.

## Acceptance criteria

- Given a title whose slug is longer than `maxLength`, when `slugify(title, { maxLength })` is called, the result is at most `maxLength` characters.
- Given the first `maxLength` characters of the slug contain a dash, the result stops at the last such dash: no partial word, no trailing dash.
- Given the slug has no dash within `maxLength`, the result is the first `maxLength` characters with no trailing dash.
- Given a limit that lands on a dash, the result does not end in a dash.
- Given `maxLength` at or above the slug's length, the result equals `slugify(title)`.
- Given no second argument or an options object without `maxLength`, the result equals today's output.
- Given an accented title, the limit applies to the finished ASCII slug, not the title.
- The README names the option and says the slug is cut at a dash boundary when one fits, otherwise at the limit.

## Proof

- `npm test` (Node test runner) passes: new cases cover each acceptance criterion above, and the three existing tests pass unchanged.
- The README section for the option reads correctly and matches the behaviour shown in the tests.

## Open decisions

None.
