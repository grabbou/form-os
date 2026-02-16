import Anthropic, { toFile } from "@anthropic-ai/sdk"

export const ANTHROPIC_MODEL_ID = process.env.ANTHROPIC_MODEL ?? "claude-opus-4-6"
export const ANTHROPIC_FILES_BETA = "files-api-2025-04-14"
export const ANTHROPIC_SKILLS_BETA = "skills-2025-10-02"
export const ANTHROPIC_CODE_EXECUTION_BETA = "code-execution-2025-08-25"

const REQUIRED_ANTHROPIC_BETAS = [
  ANTHROPIC_FILES_BETA,
]

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY

if (!ANTHROPIC_API_KEY) {
  throw new Error(
    "ANTHROPIC_API_KEY is not set. Please set it in your environment variables to use the AI features.",
  )
}

let anthropicClient: Anthropic | null = null

export function getAnthropicClient(): Anthropic {
  if (!anthropicClient) {
    anthropicClient = new Anthropic({
      apiKey: ANTHROPIC_API_KEY,
    })
  }

  return anthropicClient
}

export function withAnthropicBetas(extra: string[] = []): string[] {
  return Array.from(new Set([...REQUIRED_ANTHROPIC_BETAS, ...extra]))
}

export function withAnthropicSkillBetas(): string[] {
  return [
    ANTHROPIC_FILES_BETA,
    ANTHROPIC_SKILLS_BETA,
    ANTHROPIC_CODE_EXECUTION_BETA,
  ]
}

export async function uploadPdfToAnthropic(params: {
  bytes: Uint8Array
  fileName: string
  mediaType?: string
}): Promise<string> {
  const client = getAnthropicClient()
  const uploadFile = await toFile(
    params.bytes,
    params.fileName,
    { type: params.mediaType || "application/pdf" },
  )
  const fileMetadata = await client.beta.files.upload({
    file: uploadFile,
    betas: [ANTHROPIC_FILES_BETA],
  })
  return fileMetadata.id
}

export function anthropicFileDocumentBlock(fileId: string, title?: string) {
  return {
    type: "document" as const,
    source: {
      type: "file" as const,
      file_id: fileId,
    },
    ...(title ? { title } : {}),
  }
}
