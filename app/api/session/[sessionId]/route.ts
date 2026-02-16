import { NextResponse } from "next/server"
import { z } from "zod"

import {
  confirmationDetailsSchema,
  interviewFormStepSchema,
} from "@/lib/ai/contracts"
import {
  getFormSession,
  updateFormSession,
  type SessionStage,
} from "@/lib/session-store"

const patchSchema = z.object({
  selectedIntent: z.string().optional(),
  stage: z.enum(["intent", "confirmation", "form", "summary"]).optional(),
  confirmationDetails: confirmationDetailsSchema.nullable().optional(),
  interview: z.array(interviewFormStepSchema).optional(),
})

function toClientSession(session: NonNullable<Awaited<ReturnType<typeof getFormSession>>>) {
  return {
    id: session.id,
    createdAt: session.createdAt,
    updatedAt: session.updatedAt,
    stage: session.stage,
    parsedForm: session.parsedForm,
    file: {
      name: session.file.name,
      type: session.file.type,
      size: session.file.size,
    },
    intentOptions: session.intentOptions,
    intentAssistantMessage: session.intentAssistantMessage,
    selectedIntent: session.selectedIntent,
    confirmationDetails: session.confirmationDetails,
    interview: session.interview,
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> },
) {
  const { sessionId } = await params
  const session = await getFormSession(sessionId)

  if (!session) {
    return NextResponse.json({ error: "Session not found." }, { status: 404 })
  }

  return NextResponse.json(toClientSession(session))
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> },
) {
  const { sessionId } = await params
  const body = await request.json().catch(() => null)
  const parsed = patchSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid session patch payload.", details: parsed.error.issues },
      { status: 400 },
    )
  }

  const next = await updateFormSession(sessionId, (current) => ({
    ...current,
    selectedIntent: parsed.data.selectedIntent ?? current.selectedIntent,
    stage: (parsed.data.stage as SessionStage | undefined) ?? current.stage,
    confirmationDetails:
      parsed.data.confirmationDetails !== undefined
        ? parsed.data.confirmationDetails
        : current.confirmationDetails,
    interview: parsed.data.interview ?? current.interview,
  }))

  if (!next) {
    return NextResponse.json({ error: "Session not found." }, { status: 404 })
  }

  return NextResponse.json(toClientSession(next))
}
