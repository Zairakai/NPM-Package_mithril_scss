# Contributing

> This project follows the [Zairakai Global Contributing Guide][handbook-contributing].  
> Please read it before contributing. The sections below document project-specific workflow.

---

## Development Workflow

| Step | Command / Action | Description |
| :--- | :--- | :--- |
| **1. Install** | `npm install` | Install dependencies and set up git hooks. |
| **2. Branch** | `git checkout -b feature/#TICKET-name` | Create a feature branch from `develop`. |
| **3. Code** | *(your IDE)* | Implement your changes following quality standards. |
| **4. Quality** | `make quality` | Run the full quality gate. |
| **5. Test** | `make test` | Ensure all tests are passing. |
| **6. Commit** | `git commit -m "type(scope): #TICKET subject"` | Use [Conventional Commits][git-rules] format. |
| **7. Push** | `git push origin feature/#TICKET-name` | Push and open a Merge Request to `develop`. |

---

## Types of Contributions

| Type | Guidelines |
| :--- | :--- |
| **🐛 Bug Reports** | Use the issue template. Include minimal reproduction steps, browser/Node.js version, and SCSS compiler version. |
| **✨ Feature Requests** | Describe the use case. Must fit the scope (grid, spacing, typography, responsive utilities). |
| **📐 Grid System** | In `src/grid.scss`. Follow mobile-first BEM approach. Keep breakpoints consistent with `src/variables.scss`. |
| **📏 Spacing / Variables** | In `src/spacing.scss` and `src/variables.scss`. Keep naming stable - breaking changes require major bump. |
| **🎨 Mixins / Functions** | In `src/mixins.scss` and `src/functions.scss`. Document input/output. Export from `src/index.scss`. |
| **🧩 New Modules** | Follow BEM naming convention. Add to `src/index.scss`. Include compile test in `tests/unit/`. |

---

## Quality Targets

| Command | Tool | Description |
| :--- | :--- | :--- |
| `make quality` | All | Full static analysis and formatting gate. |
| `make quality-fix` | All | Apply the fixes that the tools can make. |
| `make stylelint` | Stylelint | Run SCSS static analysis. |
| `make prettier` | Prettier | Check code formatting. |
| `make knip` | Knip | Detect dead code and unused dependencies. |
| `make markdownlint` | Markdownlint | Validate Markdown documentation. |
| `make test` | Vitest | Run the compile and unit tests. |
| `make bats` | BATS | Run shell script integration tests. |

--- | :--- | :--- |
| `make quality` | All | Full quality gate (stylelint, prettier, tests). |
| `make stylelint` | Stylelint | SCSS linting. |
| `make prettier` | Prettier | Code formatting check. |
| `make test` | Vitest | Run compile and unit tests. |
| `make markdownlint` | Markdownlint | Validate Markdown documentation. |

---

## Documentation site

The site has the guides, a gallery of the component styles and the reference of the Sass API. The reference is **generated** from the SassDoc comments (`///`) of `src/`, so it cannot drift from the code: write the documentation where the function, the mixin or the variable is written.

| Where | What |
| :--- | :--- |
| `docs/data/guides/*.md` | The guides, written by hand, with their own front matter. |
| `docs/data/index.md` | The home page. |
| `docs/scripts/pages.mjs` | Reads the SassDoc comments and writes the pages of the reference. Not published by the setup. |
| `docs/astro.extend.mjs`, `docs/src/styles/demo.scss` | The styles of the gallery, which are the component styles of this package, limited to `.zk-demo`. Not published by the setup. |
| The rest of `docs/` | The generic part of the site, published by `@zairakai/js-dev-tools` (`setup-project.sh --publish=docs`): do not edit it here. |

- Try the site: in the Node image, `cd docs && npm ci && npm run build`, then serve `docs/dist`.
- The job `pages` of the pipeline builds the site of every released version from its own tag, and of `main` as `next`. Only the latest version is indexed.
- The pages, the assets and `docs/node_modules` are not committed.

---

[handbook-contributing]: https://gitlab.com/zairakai/handbook/-/blob/main/CONTRIBUTING.md
[git-rules]: https://gitlab.com/zairakai/handbook/-/blob/main/policies/git-rules.md
