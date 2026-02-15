"use client"

import { useEffect, useState } from "react"
import { Check, FileText, Loader2 } from "lucide-react"
import { PARSING_STEPS } from "@/lib/mock-form-data"

interface ParsingScreenProps {
  fileName: string
  onComplete: () => void
}

export function ParsingScreen({ fileName, onComplete }: ParsingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    let progressInterval: NodeJS.Timeout

    const totalDuration = PARSING_STEPS.reduce((sum, s) => sum + s.duration, 0)
    let elapsed = 0

    progressInterval = setInterval(() => {
      elapsed += 50
      setProgress(Math.min((elapsed / totalDuration) * 100, 100))
    }, 50)

    const runSteps = (step: number) => {
      if (step >= PARSING_STEPS.length) {
        clearInterval(progressInterval)
        setProgress(100)
        setTimeout(onComplete, 600)
        return
      }
      setCurrentStep(step)
      timeout = setTimeout(() => runSteps(step + 1), PARSING_STEPS[step].duration)
    }

    runSteps(0)

    return () => {
      clearTimeout(timeout)
      clearInterval(progressInterval)
    }
  }, [onComplete])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="mx-auto w-full max-w-md animate-fade-in">
        {/* Document icon with scanning effect */}
        <div className="relative mx-auto mb-10 flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-primary/10" />
          <div className="absolute inset-0 rounded-3xl animate-pulse-ring border-2 border-primary/20" />
          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <FileText className="h-8 w-8" />
          </div>
          <div className="absolute inset-x-4 top-4 h-0.5 animate-scan-line rounded-full bg-primary/40" />
        </div>

        {/* File name */}
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground text-balance">Understanding Your Document</h2>
          <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
            We are reading and analyzing your form to build a personalized fill experience.
          </p>
          <div className="inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5">
            <FileText className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="font-mono text-sm text-muted-foreground">{fileName}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Analyzing</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Steps list */}
        <div className="space-y-3">
          {PARSING_STEPS.map((step, i) => {
            const isComplete = i < currentStep
            const isActive = i === currentStep
            return (
              <div
                key={step.label}
                className={`flex items-center gap-3 rounded-xl px-4 py-3.5 transition-all duration-300 ${
                  isActive
                    ? "bg-card shadow-sm border border-border"
                    : isComplete
                    ? "opacity-60"
                    : "opacity-30"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-medium transition-all ${
                    isComplete
                      ? "bg-success text-success-foreground"
                      : isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {isComplete ? (
                    <Check className="h-4 w-4" />
                  ) : isActive ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Your document is processed locally and encrypted end-to-end.
        </p>
      </div>
    </div>
  )
}
