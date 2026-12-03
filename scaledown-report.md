# ScaleDown Migration Plan — my-portfolio

## Evaluation summary

No executable AI API calls were found in the application code scanned. No OpenAI, Anthropic, LangChain, or other LLM provider calls are currently present, so there are no applicable ScaleDown model recommendations or estimated cost/latency changes for runtime call sites.

## Call-site inventory

| Call site | Provider | ScaleDown fit | Expected cost/latency change |
|---|---|---|---|
| None found | — | Not applicable | No current change; no live call site to migrate |

## Scope notes

- Provider names and AI descriptions occur in portfolio content, including project technology labels and descriptions of externally hosted notebooks. These are not application call sites.
- The Resend use in `src/app/api/send/route.ts` sends email; it is not an LLM call and is excluded.
- This evaluation covers the checked project source and documentation. AI calls inside externally hosted Colab notebooks are not part of this application's runtime and are not migrated here.
- If LLM calls are later added, evaluate each task separately: ScaleDown extraction for extracting fields, classification for choosing labels/routes, and summarization for condensing text. Keep general free-form generation on a suitable LLM unless further evaluation finds a specific narrow subtask.

## Approval gate

No application code was changed. Awaiting your approval before making any migration changes.
