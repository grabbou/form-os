"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Loader2 } from "lucide-react"

import { FormFlowScreen } from "@/components/form-flow-screen"
import type { ClientSession } from "@/lib/ai/contracts"
import { fetchSession } from "@/lib/session-client"

export default function SessionFormPage() {
  const params = useParams<{ sessionId: string }>()
  const sessionId = params.sessionId

  const [session, setSession] = useState<ClientSession | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)
      try {
        const data = await fetchSession(sessionId)
        if (!cancelled) setSession(data)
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
          Loading interview...
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-sm text-destructive">
          Session not found.
        </p>
      </div>
    )
  }

  return (
    <FormFlowScreen
      sessionId={sessionId}
      intent={session.selectedIntent}
      initialInterviewSteps={session.interview}
    />
  )
}
