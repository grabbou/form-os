import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod"
import { NextResponse } from "next/server"
import { z } from "zod"

import { confirmationDetailsSchema } from "@/lib/ai/contracts"
import {
  ANTHROPIC_MODEL_ID,
  anthropicFileDocumentBlock,
  getAnthropicClient,
  withAnthropicBetas,
} from "@/lib/ai/model"
import { CONFIRMATION_DETAILS_PROMPT } from "@/lib/ai/prompts"
import {
  getFormSession,
  updateFormSession,
} from "@/lib/session-store"

const requestSchema = z.object({
  sessionId: z.string(),
})

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = requestSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Missing sessionId." }, { status: 400 })
  }

  const session = await getFormSession(parsed.data.sessionId)
  if (!session) {
    return NextResponse.json({ error: "Session not found." }, { status: 404 })
  }

  if (session.confirmationDetails) {
    return NextResponse.json(session.confirmationDetails)
  }

  try {
    const client = getAnthropicClient()
    const result = await client.beta.messages.parse({
      model: ANTHROPIC_MODEL_ID,
      max_tokens: 2048,
      output_format: betaZodOutputFormat(confirmationDetailsSchema),
      system: CONFIRMATION_DETAILS_PROMPT,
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
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Generate confirmation details for this form flow.",
            },
          ],
        },
      ],
      betas: withAnthropicBetas(),
    })

    const output = result.parsed_output
    if (!output) {
      throw new Error("Model did not return parsed confirmation details.")
    }

    await updateFormSession(session.id, (current) => ({
      ...current,
      stage: "confirmation",
      confirmationDetails: output,
    }))

    return NextResponse.json(output)
  } catch (error) {
    const err =
      error instanceof Error
        ? { name: error.name, message: error.message }
        : { name: "UnknownError", message: "Unknown error" }
    console.error("[confirmation-details]", err)

    return NextResponse.json(
      {
        error: "Failed to generate confirmation details.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
