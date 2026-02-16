import { createClient } from "redis"

import type {
  ConfirmationDetails,
  InterviewFormStep,
  IntentOption,
  ParsedForm,
} from "@/lib/ai/contracts"

export type SessionStage = "intent" | "confirmation" | "form" | "summary"

type StoredFile = {
  name: string
  type: string
  size: number
  fileId: string
}

export type FormSession = {
  id: string
  createdAt: string
  updatedAt: string
  stage: SessionStage
  file: StoredFile
  parsedForm: ParsedForm
  intentOptions: IntentOption[]
  intentAssistantMessage: string
  selectedIntent: string
  confirmationDetails: ConfirmationDetails | null
  interview: InterviewFormStep[]
}

const SESSION_TTL_SECONDS = 60 * 60 * 24
const REDIS_URL = process.env.REDIS_URL || process.env.FORM_OS_REDIS_REDIS_URL
const SESSION_COLLECTION_ID = "form_sessions"

type RedisClient = ReturnType<typeof createClient>

let redisClientPromise: Promise<RedisClient> | null = null

function sessionCollectionKey(sessionId: string): string {
  return `${SESSION_COLLECTION_ID}:${sessionId}`
}

function assertRedisConfig(): void {
  if (!REDIS_URL) {
    throw new Error(
      "Vercel Redis environment is missing. Run `vercel env pull .env.local` or start with `vercel dev`.",
    )
  }
}

async function getRedisClient(): Promise<RedisClient> {
  assertRedisConfig()

  if (!redisClientPromise) {
    const client = createClient({ url: REDIS_URL })
    client.on("error", (error) => {
      console.error("[redis]", {
        name: error.name,
        message: error.message,
      })
    })
    redisClientPromise = client.connect().then(() => client)
  }

  return redisClientPromise
}

function nowIso(): string {
  return new Date().toISOString()
}

function createSessionId(): string {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 16)
}

export function mergeInterviewAnswers(
  steps: InterviewFormStep[],
): Record<string, string> {
  const merged: Record<string, string> = {}
  for (const step of steps) {
    Object.assign(merged, step.formData)
  }

  return merged
}

export async function createFormSession(input: {
  file: File
  fileId: string
  parsedForm: ParsedForm
  intentOptions: IntentOption[]
  intentAssistantMessage: string
}): Promise<FormSession> {
  const session: FormSession = {
    id: createSessionId(),
    createdAt: nowIso(),
    updatedAt: nowIso(),
    stage: "intent",
    file: {
      name: input.file.name,
      type: input.file.type || "application/pdf",
      size: input.file.size,
      fileId: input.fileId,
    },
    parsedForm: input.parsedForm,
    intentOptions: input.intentOptions,
    intentAssistantMessage: input.intentAssistantMessage,
    selectedIntent: "",
    confirmationDetails: null,
    interview: [],
  }

  await setFormSession(session)
  return session
}

export async function getFormSession(sessionId: string): Promise<FormSession | null> {
  if (!sessionId) return null
  const redis = await getRedisClient()
  const record = await redis.get(sessionCollectionKey(sessionId))
  if (!record) return null
  const parsed = JSON.parse(record) as FormSession
  if (!parsed.file?.fileId || !Array.isArray(parsed.interview)) {
    return null
  }
  return parsed
}

export async function setFormSession(session: FormSession): Promise<void> {
  const nextSession = {
    ...session,
    updatedAt: nowIso(),
  }
  const redis = await getRedisClient()
  await redis.set(sessionCollectionKey(nextSession.id), JSON.stringify(nextSession), {
    EX: SESSION_TTL_SECONDS,
  })
}

export async function updateFormSession(
  sessionId: string,
  updater: (session: FormSession) => FormSession,
): Promise<FormSession | null> {
  const current = await getFormSession(sessionId)
  if (!current) return null

  const next = updater(current)
  await setFormSession(next)
  return next
}
