import {
  ANTHROPIC_FILES_BETA,
  ANTHROPIC_MODEL_ID,
  getAnthropicClient,
  withAnthropicSkillBetas,
} from "@/lib/ai/model"
import { PDF_FILL_PROMPT } from "@/lib/ai/prompts"
import {
  getFormSession,
} from "@/lib/session-store"

export const maxDuration = 180

function extractFileIds(response: any): string[] {
  const fileIds: string[] = [];
  for (const item of response.content) {
    if (item.type === "bash_code_execution_tool_result") {
      const contentItem = item.content;
      if (contentItem.type === "bash_code_execution_result") {
        for (const file of contentItem.content) {
          if ("file_id" in file) {
            fileIds.push(file.file_id);
          }
        }
      }
    }
  }
  return fileIds;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sessionId = searchParams.get("sessionId")
  if (!sessionId) {
    return Response.json({ error: "Missing sessionId query parameter." }, { status: 400 })
  }

  return exportFilledPdfForSession(sessionId)
}

async function exportFilledPdfForSession(sessionId: string) {
  const session = await getFormSession(sessionId)
  if (!session) {
    return Response.json({ error: "Session not found." }, { status: 404 })
  }

  try {
    const documentFileId = session.file.fileId
    if (!documentFileId) {
      return Response.json({ error: "Missing Anthropic document file ID." }, { status: 400 })
    }
    
    const client = getAnthropicClient()
    
    const conversationHistory = session.interview.flatMap((step) => [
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
    const response = await client.beta.messages.stream({
      model: ANTHROPIC_MODEL_ID,
      max_tokens: 4096,
      system: PDF_FILL_PROMPT,
      betas: withAnthropicSkillBetas(),
      tools: [{ type: "code_execution_20250825", name: "code_execution" }],
      messages: [
        ...conversationHistory,
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Please fill the PDF form based on the provided information and return the filled PDF as a file_id in a code_execution_tool_result block.`,
            },
            {
              type: 'container_upload',
              file_id: documentFileId,
            }
          ],
        }
      ],
    })
    const res = await response.finalMessage()
    const outputFileId = extractFileIds(res)
    if (!outputFileId) {
      return Response.json(
        { error: "Anthropic did not return an output PDF file_id." },
        { status: 502 },
      )
    }

    const downloadResponse = await client.beta.files.download(outputFileId[0], {
      betas: [ANTHROPIC_FILES_BETA],
    })
    const filledBytes = new Uint8Array(await downloadResponse.arrayBuffer())

    if (filledBytes.byteLength === 0) {
      return Response.json({ error: "Downloaded PDF file is empty." }, { status: 502 })
    }

    return new Response(filledBytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="filled-form.pdf"`,
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    return Response.json(
      {
        error: "Failed to export filled PDF.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
