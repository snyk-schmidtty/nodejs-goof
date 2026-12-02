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
