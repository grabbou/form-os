# FormOS Next.js Implementation Plan

## Goal
Build a server-first Next.js flow where a user uploads a form, selects intent, iteratively answers AI-selected sections, and then sees a streamed JSON-rendered summary before PDF fill.

## Architecture
- Use App Router with a server-rendered entry page (`/app/page.tsx`).
- Keep orchestration in the client `app/page.tsx` for screen transitions.
- Use Next.js route handlers as server functions for AI calls and streaming.

## AI Contracts
- Shared Zod contracts in `lib/ai/contracts.ts` for:
  - parsed form metadata
  - intent options
  - interview loop (`needs_more_info` vs `ready_to_fill_pdf`)
  - final summary object
- Baseline interview prompt in `lib/ai/prompts.ts`, always including:
  - form context
  - user request
  - intent
  - collected answers
  - asked sections

## Streaming Strategy
- Use AI SDK `streamText` on server.
- Build system prompts from `json-render` catalog via `catalog.prompt()`.
- Pass current UI tree context into system prompt so model refines existing UI.
- Stream model output directly as JSONL patch lines (`SpecStream`) from routes.
- Render streamed specs client-side with `@json-render/react` (`useUIStream` + `Renderer`).

## UX Flow
1. Upload form (`UploadScreen`) and send PDF directly to AI for intent analysis.
2. Generate intent options (`IntentScreen`) from AI output, including `documentContext`.
3. Start iterative interview (`FormFlowScreen`):
   - stream one small section of dynamic fields
   - validate required answers
   - request next section
   - repeat until model returns ready status
4. Stream final summary (`SummaryScreen`) using JSON patches.

## Verification Checkpoints
- Route handlers compile and return schema-compliant outputs.
- Interview loop repeats while status is `needs_more_info`.
- Ready status auto-transitions to summary.
- Summary is rendered via streamed JSON patches.
- App requires Anthropic credentials for model-driven UI generation.
