---
mr_iid: 4
---
# slugify: optional maximum length

Part of #3.

Long titles make long URLs. Add an optional second argument `slugify(title, { maxLength })`: when set, the slug is cut to at most `maxLength` characters, at a dash boundary where one exists inside the limit, and never ends in a dash. Without the option nothing changes. Cover it with tests and mention the option in the README.
