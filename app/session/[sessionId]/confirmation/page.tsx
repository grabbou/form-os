"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

import { ConfirmationScreen } from "@/components/confirmation-screen"
import type { ClientSession } from "@/lib/ai/contracts"
import { fetchSession, patchSession } from "@/lib/session-client"

export default function SessionConfirmationPage() {
  const params = useParams<{ sessionId: string }>()
  const router = useRouter()
  const sessionId = params.sessionId

  const [session, setSession] = useState<ClientSession | null>(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)
      setErrorMessage("")
      try {
        const data = await fetchSession(sessionId)
        if (!cancelled) setSession(data)
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            error instanceof Error ? error.message : "Failed to load session.",
          )
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [sessionId])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading confirmation...
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-sm text-destructive">
          {errorMessage || "Session not found."}
        </p>
      </div>
    )
  }

  return (
    <ConfirmationScreen
      sessionId={sessionId}
      onProceed={async () => {
        await patchSession(sessionId, { stage: "form" })
        router.push(`/session/${sessionId}/form`)
      }}
    />
  )
}
