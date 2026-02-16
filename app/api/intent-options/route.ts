import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod"
import { NextResponse } from "next/server"
import {
  intentOptionsSchema,
} from "@/lib/ai/contracts"
import {
  ANTHROPIC_MODEL_ID,
  anthropicFileDocumentBlock,
  getAnthropicClient,
  uploadPdfToAnthropic,
  withAnthropicBetas,
} from "@/lib/ai/model"
import { INTENT_PROMPT } from "@/lib/ai/prompts"
import { createFormSession } from "@/lib/session-store"

export async function POST(request: Request) {
  const formData = await request.formData()
  const file = formData.get("file")

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file upload." }, { status: 400 })
  }

  try {
    const fileData = new Uint8Array(await file.arrayBuffer())
    const fileId = await uploadPdfToAnthropic({
      bytes: fileData,
      fileName: file.name,
      mediaType: file.type || "application/pdf",
    })
    const client = getAnthropicClient()

    const result = await client.beta.messages.parse({
      model: ANTHROPIC_MODEL_ID,
      max_tokens: 2048,
      output_format: betaZodOutputFormat(intentOptionsSchema),
      messages: [
        {
          role: "user",
          content: [
            {
              ...anthropicFileDocumentBlock(fileId, file.name),
              cache_control: { type: "ephemeral" },
            },
          ],
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Generate intent options for this uploaded PDF."
            },
          ],
        },
      ],
      system: INTENT_PROMPT,
      betas: withAnthropicBetas(),
    })
    const output = result.parsed_output
    if (!output) {
      throw new Error("Model did not return parsed intent output.")
    }

    const parsedForm = {
      fileName: file.name,
      fileType: file.type || "application/pdf",
      fileSize: file.size,
      formContext: "",
    }

    const session = await createFormSession({
      file,
      fileId,
      parsedForm,
      intentOptions: output.options,
      intentAssistantMessage: output.assistantMessage,
    })

    return NextResponse.json({
      sessionId: session.id,
      parsedForm,
      ...output,
    })
  } catch (error) {
    const err =
      error instanceof Error
        ? { name: error.name, message: error.message }
        : { name: "UnknownError", message: "Unknown error" }
    console.error("[intent-options]", err)

    return NextResponse.json(
      {
        error: "Failed to generate intent options from model.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
