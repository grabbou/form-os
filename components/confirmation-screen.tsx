"use client"

import { useEffect, useState } from "react"
import {
  FileText,
  Clock,
  CheckCircle2,
  ArrowRight,
  Info,
  Sparkles,
  Loader2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import type { ConfirmationDetails } from "@/lib/ai/contracts"

interface ConfirmationScreenProps {
  sessionId: string
  onProceed: () => Promise<void>
}

export function ConfirmationScreen({
  sessionId,
  onProceed,
}: ConfirmationScreenProps) {
  const [details, setDetails] = useState<ConfirmationDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isProceeding, setIsProceeding] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function loadConfirmationDetails() {
      setIsLoading(true)
      setErrorMessage("")

      try {
        const response = await fetch("/api/confirmation-details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        })

        const responseBody = (await response.json().catch(() => null)) as
          | ConfirmationDetails
          | { error?: string; details?: string }
          | null

        if (!response.ok) {
          const message =
            (responseBody && "details" in responseBody && responseBody.details) ||
            (responseBody && "error" in responseBody && responseBody.error) ||
            "Failed to generate confirmation details."
          throw new Error(message)
        }

        if (!cancelled) {
          setDetails(responseBody as ConfirmationDetails)
        }
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Failed to generate confirmation details.",
          )
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadConfirmationDetails()

    return () => {
      cancelled = true
    }
  }, [retryCount, sessionId])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-xl animate-fade-in">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10">
            <CheckCircle2 className="h-7 w-7 text-success" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground text-balance">
            Your personalized flow is ready
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We tailored the next steps to your selected intent and uploaded form.
          </p>
        </div>

        {isLoading ? (
          <div className="mb-6 flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating confirmation details...
          </div>
        ) : null}

        {errorMessage ? (
          <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 px-5 py-4">
            <p className="text-sm text-destructive">{errorMessage}</p>
            <div className="mt-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setRetryCount((value) => value + 1)}
              >
                Retry
              </Button>
            </div>
          </div>
        ) : null}

        {details ? (
          <>
            <div className="mb-6 overflow-hidden rounded-xl border border-border/70 bg-card">
              <div className="flex items-start gap-4 border-b border-border/60 bg-secondary/20 px-6 py-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                      {details.formCode}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {details.issuer}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-foreground leading-snug">
                    {details.formType}
                  </h2>
                </div>
              </div>

              <div className="border-b border-border/60 px-6 py-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-foreground">
                    {details.purpose}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 px-6 py-4">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Estimated time:
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {details.estimatedTime}
                </span>
              </div>
            </div>

            <div className="mb-6 rounded-xl border border-border/60 bg-card px-6 py-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                You will need
              </p>
              <ul className="space-y-2.5">
                {details.keyRequirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-2.5">
                    <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm text-foreground leading-relaxed">
                      {requirement}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8 flex items-start gap-3 rounded-xl border border-primary/15 bg-primary/[0.03] px-5 py-3.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                {details.assistantMessage}
              </p>
            </div>
          </>
        ) : null}

        <div className="text-center">
          <Button
            onClick={async () => {
              setIsProceeding(true)
              await onProceed()
            }}
            size="lg"
            disabled={isLoading || !details || isProceeding}
            className="gap-2.5 rounded-xl px-8 text-base"
          >
            {isProceeding ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Starting...
              </>
            ) : (
              <>
                Start Filling
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            You can edit any answer and go back at any time.
          </p>
          <div className="mt-3">
            <a href="/" className="text-sm text-muted-foreground underline-offset-4 hover:text-destructive hover:underline">
              Cancel
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
