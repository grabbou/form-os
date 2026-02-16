# Agent Working Guide

## Before Implementing
- State assumptions explicitly before coding.
- If the request is ambiguous, list interpretations instead of silently picking one.
- Prefer the simplest approach that solves the asked problem.
- Push back when complexity is unnecessary.

## Code Change Principles
- Make the minimum code changes required to solve the task.
- Avoid speculative features and future-proofing abstractions.
- Do not create abstractions for one-time use.
- Keep edits surgical and aligned with existing style.
- Remove unused imports/variables introduced by your own change.

## Next.js + AI Configuration Guidance
- Use App Router server components for entry and SSR concerns.
- Keep server logic in route handlers or server functions.
- Keep AI prompts/versioned prompt templates in dedicated files under `lib/ai/`.
- Keep schema contracts in one place (`lib/ai/contracts.ts`) and validate all external input.
- Prefer streaming-first implementations for long-running AI responses.
- Use deterministic fallback behavior when API credentials are missing.

## Verification Rules
- Convert tasks into verifiable goals with clear success criteria.
- For multi-step work, keep a short plan with checkpoints.
- Validate API shape assumptions with schemas.
- Run lint/type checks after changes and fix regressions before completion.

## Scope Discipline
- Keep components and routes small and direct.
- Reuse existing UI components where possible.
- Avoid introducing global state unless it is required.
- Keep naming and folder structure straightforward.
