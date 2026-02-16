# FormOS

Tax filings and official paperwork are rigid, confusing, and easy to get wrong, even when the information itself is simple. Most digital solutions simply replicate paper forms on a screen, forcing users to navigate a static wall of fields without context or guidance.

FormOS rethinks this from the ground up. It turns any PDF into a dynamic, step-by-step workflow powered by Claude Opus 4.6 with native PDF understanding. Instead of mapping templates manually, the system interprets the actual document, decides what information is required, and generates the interface in real time using a fully dynamic generative UI. Each question adapts to prior answers and available context, reducing cognitive load and preventing errors before they happen.

At the end, FormOS produces a completed output file, transforming complex tax and compliance filings into a structured, guided experience driven by an autonomous agent rather than a static form.

## Stack

- Next.js (App Router) on Vercel
- Redis for session state and workflow continuity
- Anthropic Claude Opus 4.6 for PDF understanding and reasoning
- Anthropic Files API + Skills + Code Execution for file-native workflows
- JSON-Render for fully dynamic generative UI, where interview screens are generated live during Q&A for maximum UX

## Caveats

- Generation is currently rather slow in some cases.
- PDF export can take around 3 minutes when the source PDF does not contain native form fields.
- This is an active area for improvement.
