"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { JSONUIProvider, Renderer, useUIStream } from "@json-render/react"
import { Loader2 } from "lucide-react"

import type { InterviewFormStep } from "@/lib/ai/contracts"
import { jsonRenderRegistry } from "@/components/json-render/registry"
import { InterviewNavContext } from "@/components/json-render/interview-nav-context"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface FormFlowScreenProps {
  sessionId: string
  intent: string
  initialInterviewSteps: InterviewFormStep[]
  errorMessage?: string
}

function normalizeFormData(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object") return {}
  const next: Record<string, string> = {}

  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === "string") {
      next[key] = entry
      continue
    }
    if (typeof entry === "boolean") {
      next[key] = entry ? "true" : "false"
      continue
    }
    if (entry == null) {
      next[key] = ""
      continue
    }
    next[key] = String(entry)
  }

  return next
}


function normalizeAssistantMessage(value: unknown): string {
  return typeof value === "string" ? value : ""
}

function mergeStepsToAnswers(steps: InterviewFormStep[]): Record<string, string> {
  const merged: Record<string, string> = {}
  for (const step of steps) {
    Object.assign(merged, step.formData)
  }
  return merged
}

export function FormFlowScreen(props: FormFlowScreenProps) {
  const { sessionId, intent, errorMessage = "" } = props
  const router = useRouter()
  const { spec, isStreaming, error, send } = useUIStream({ api: "/api/interview-step" })
  const formRef = useRef<HTMLFormElement>(null)
  const initialSteps = useMemo(() => props.initialInterviewSteps, [props.initialInterviewSteps])
  const [completedSteps, setCompletedSteps] = useState<InterviewFormStep[]>([])
  const completedStepsRef = useRef(completedSteps)
  completedStepsRef.current = completedSteps

  const showInitialLoading = isStreaming || !spec?.root

  useEffect(() => {
    void send("Initialize interview flow.", {
      sessionId,
      formData: {},
      steps: initialSteps,
      assistantMessage: "",
    })
  }, [initialSteps, send, sessionId])

  const exportFilledPdf = useCallback(async () => {
    if (isStreaming) return

    const exportUrl = `/api/export-filled-pdf?sessionId=${encodeURIComponent(sessionId)}`
    window.open(exportUrl, "_blank", "noopener,noreferrer")
  }, [isStreaming, sessionId])

  const requestNextStep = async (params?: Record<string, unknown>) => {
    if (isStreaming) return
    if (formRef.current && !formRef.current.reportValidity()) return

    const formData = normalizeFormData(params?.formData)
    const assistantMessage = normalizeAssistantMessage(params?.assistantMessage)

    setCompletedSteps(prev => [...prev, { formData, assistantMessage }])
    await send("Generate next interview step UI.", {
      sessionId,
      formData,
      assistantMessage,
    })
  }

  const requestPreviousStep = useCallback(async () => {
    if (isStreaming) return
    const current = completedStepsRef.current
    if (current.length === 0) return

    const prevSteps = current.slice(0, -1)
    setCompletedSteps(prevSteps)
    await send("Go back to the previous step.", {
      sessionId,
      formData: {},
      steps: [...initialSteps, ...prevSteps],
      assistantMessage: "",
    })
  }, [initialSteps, isStreaming, send, sessionId])

  const handlers = {
    requestNextStep: async (params?: Record<string, unknown>) => {
      await requestNextStep(params)
    },
    exportFilledPdf: async () => {
      await exportFilledPdf()
    },
  }

  return (
    <InterviewNavContext.Provider
      value={{ canGoBack: completedSteps.length > 0, isStreaming, onGoBack: requestPreviousStep }}
    >
    <JSONUIProvider
      registry={jsonRenderRegistry}
      initialState={{
        steps: props.initialInterviewSteps,
        answers: mergeStepsToAnswers(props.initialInterviewSteps),
        assistantMessage: "",
      }}
      handlers={handlers}
    >
      <div className="flex min-h-screen flex-col bg-background">
        <header className="border-b border-border bg-card/80 backdrop-blur-lg">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-4 md:px-6">
            <div>
              <p className="text-sm font-semibold text-foreground">Interview</p>
              <p className="text-xs text-muted-foreground">Intent: {intent}</p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                  Cancel
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel the interview?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your progress will not be saved. You will be taken back to the home page.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep filling</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => router.push("/")}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Yes, cancel
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 md:px-6">
          {errorMessage ? (
            <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {errorMessage}
            </p>
          ) : null}

          {error ? <p className="mb-4 text-sm text-destructive">{error.message}</p> : null}

          <form ref={formRef}>
            {showInitialLoading ? (
              <div className="flex min-h-[55vh] items-center justify-center">
                <div className="w-full max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/10">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Preparing next section
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 w-2/5 animate-pulse rounded-md bg-muted" />
                    <div className="h-4 w-4/5 animate-pulse rounded-md bg-muted" />
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="h-11 w-full animate-pulse rounded-lg bg-muted" />
                    <div className="h-11 w-full animate-pulse rounded-lg bg-muted" />
                    <div className="h-11 w-2/3 animate-pulse rounded-lg bg-muted" />
                  </div>
                  <p className="mt-5 text-xs text-muted-foreground">
                    Analyzing your latest answers and composing the next question set.
                  </p>
                </div>
              </div>
            ) : (
              <Renderer spec={spec} registry={jsonRenderRegistry} loading={isStreaming} />
            )}
          </form>
        </main>
      </div>
    </JSONUIProvider>
    </InterviewNavContext.Provider>
  )
}
