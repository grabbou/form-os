import {
  clientSessionSchema,
  type ClientSession,
} from "@/lib/ai/contracts"

export async function fetchSession(sessionId: string): Promise<ClientSession> {
  const response = await fetch(`/api/session/${sessionId}`, {
    method: "GET",
    cache: "no-store",
  })

  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const message =
      (payload &&
        typeof payload === "object" &&
        "error" in payload &&
        typeof payload.error === "string" &&
        payload.error) ||
      "Failed to load session."
    throw new Error(message)
  }

  const parsed = clientSessionSchema.safeParse(payload)
  if (!parsed.success) {
    throw new Error("Invalid session payload.")
  }

  return parsed.data
}

export async function patchSession(
  sessionId: string,
  patch: Record<string, unknown>,
): Promise<ClientSession> {
  const response = await fetch(`/api/session/${sessionId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  })

  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const message =
      (payload &&
        typeof payload === "object" &&
        "error" in payload &&
        typeof payload.error === "string" &&
        payload.error) ||
      "Failed to update session."
    throw new Error(message)
  }

  const parsed = clientSessionSchema.safeParse(payload)
  if (!parsed.success) {
    throw new Error("Invalid session payload.")
  }

  return parsed.data
}
