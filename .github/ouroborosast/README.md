# OuroborosAST rules for nodejs-goof

Rules and decisions maintained by [OuroborosAST](https://github.com/797-Enterprises/ouroborosast).

| Path | What it is |
|---|---|
| `config.toml` | Target profile: excludes, pinned upstream baseline |
| `rules/overrides/` | Upstream OpenGrep rules narrowed by the tuning loop (same id) |
| `rules/custom/` | Rules the harness authored for missed vulnerabilities, with tests |
| `rules/suppressions.yaml` | Suppression ledger, once a tune run proposes entries |
| `rules/snyk-sanitizers.yaml` | Proposed Snyk Code Rule Extensions. Never applied automatically |
| `rules/baseline/` | Upstream rules fetched at run time. Git-ignored |

Workflows:

- `ouroborosast-gate.yml` runs on every push and PR. Deterministic, no model calls: the
  tuned and custom rules plus the approved ledger, with OPA deciding pass or fail. goof is
  vulnerable on purpose, so the gate reports (code scanning, job summary) without failing
  the check.
- `ouroborosast-tune.yml` runs the LLM loop on demand and opens a PR here with any rule,
  ledger or sanitizer changes. It needs an `ANTHROPIC_API_KEY` secret on the `llm`
  environment.

Licensing: files in `rules/overrides/` are modified upstream `opengrep-rules` and stay
under LGPL-2.1 with the Commons Clause.

## Sanitizer examples

`lib/encoding.js` and `routes/directory.js` are deliberate **false positives**. Each sink
takes request input through a project-specific helper that does neutralise it, but neither
the upstream OpenGrep rules nor Snyk Code know the helper:

| Route | Sink | Helper | Why it's safe |
|---|---|---|---|
| `GET /directory/user` | SQL string concatenation | `sqlIntegerLiteral` | Throws unless the value is 1–15 ASCII digits |
| `GET /directory/users` | `ORDER BY` concatenation | `sqlIdentifier` | Returns only a member of a fixed allow-list |
| `GET /directory/greeting` | `res.send` of HTML | `toHtmlEntities` | Entity-encodes `& < > " ' / \` =` |

A tune run should triage them as false positives with the helper as the sanitization
evidence, then propose `pattern-sanitizers` for the OpenGrep rules and Snyk Code Rule
Extensions for the exported helpers (proposals only, `rules/snyk-sanitizers.yaml`).
