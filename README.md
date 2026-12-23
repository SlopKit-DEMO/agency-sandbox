# agency-sandbox

A test project for [SlopKit Agency](https://gitlab.techtailors.net/slopkit/agency) on GitHub, served by the hosted relay at `relay.cloud.slopkit.dev` (tenant `gh-slopkit-demo`).

A small Node library (`src/slug.js`) with tests (`npm test`), so the agents have real code to change.

## Usage

```js
import { slugify } from "./src/slug.js";

slugify("Hello World");                          // "hello-world"
slugify("Hello World Again", { maxLength: 12 }); // "hello-world"
```

`slugify(title, { maxLength })` caps the finished slug at `maxLength` characters. The slug is cut at the last dash inside the limit so no word is split; if no dash fits, it is cut at `maxLength` itself. The result never ends in a dash, and a limit at or above the slug's length returns the full slug. Without `maxLength`, the output is unchanged.

Open an issue and summon an agent with `/agency <role>` or `@slopkit <role>`.
