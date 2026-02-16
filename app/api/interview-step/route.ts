import { z } from "zod"

import { interviewFormStepSchema } from "@/lib/ai/contracts"
import {
  ANTHROPIC_MODEL_ID,
  anthropicFileDocumentBlock,
  getAnthropicClient,
  withAnthropicBetas,
} from "@/lib/ai/model"
import { INTERVIEW_ASSISTANT_PROMPT } from "@/lib/ai/prompts"
import { buildInterviewCatalogPrompt } from "@/lib/ai/json-render-catalog"
import { toTextStreamResponse } from "@/lib/ai/text-stream-response"
import {
  getFormSession,
  updateFormSession,
} from "@/lib/session-store"

export const maxDuration = 60

const requestSchema = z.object({
  prompt: z.string(),
  context: z.object({
    sessionId: z.string(),
    formData: z.record(z.string(), z.string()).default({}),
    steps: z.array(interviewFormStepSchema).optional(),
    assistantMessage: z.string().default(""),
  }),
  currentSpec: z.unknown().optional(),
})

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid interview payload.", details: parsed.error.issues },
      { status: 400 },
    )
  }

  const { context } = parsed.data
  try {
    const session = await getFormSession(context.sessionId)
    if (!session) {
      return Response.json({ error: "Session not found." }, { status: 404 })
    }

    // Client-provided steps allow UI-driven replay/slicing; fallback to persisted session history.
    const baseSteps = context.steps ?? session.interview
    const existingKeys = new Set(
      baseSteps.flatMap((step) => Object.keys(step.formData)),
    )
    const submittedFormData = Object.fromEntries(
      Object.entries(context.formData).filter(([key]) => !existingKeys.has(key)),
    )
    const hasFormSubmission = Object.keys(submittedFormData).length > 0

    // Do not append on initialize/resume calls that send empty formData.
    const nextSteps = hasFormSubmission
      ? [
          ...baseSteps,
          {
            formData: submittedFormData,
            assistantMessage: context.assistantMessage,
          },
        ]
      : baseSteps
    console.log(hasFormSubmission, nextSteps)
    await updateFormSession(session.id, (current) => ({
      ...current,
      stage: "form",
      interview: nextSteps,
    }))

    const conversationHistory = nextSteps.flatMap((step) => [
      {
        role: "assistant" as const,
        content: [
          {
            type: "text" as const,
            text: step.assistantMessage || "Please provide the requested details.",
          },
        ],
      },
      {
        role: "user" as const,
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(step.formData, null, 2),
          },
        ],
      },
    ])
    const todayIsoDate = new Date().toISOString().slice(0, 10)

    const client = getAnthropicClient()
    const stream = await client.beta.messages.create({
      model: ANTHROPIC_MODEL_ID,
      max_tokens: 8192,
      stream: true,
      system: [
        {
          type: "text",
          text: buildInterviewCatalogPrompt(),
        },
        {
          type: "text",
          text: `${INTERVIEW_ASSISTANT_PROMPT}\n\nCurrent date (ISO): ${todayIsoDate}`,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [
        {
          role: "user",
          content: [
            {
              ...anthropicFileDocumentBlock(session.file.fileId, session.file.name),
              cache_control: { type: "ephemeral" },
            },
          ],
        },
        ...conversationHistory,
      ],
      betas: withAnthropicBetas(),
    })

    return toTextStreamResponse(stream)
  } catch (error) {
    return Response.json(
      {
        error: "Failed to generate interview step stream.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
