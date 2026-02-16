"use client"

import { useEffect, useState } from "react"
import { Check, FileSearch, Loader2 } from "lucide-react"

const PARSING_STEPS = [
  {
    label: "Reading document structure",
    detail: "Extracting layout, fields, and labels from the PDF",
    duration: 1200,
  },
  {
    label: "Understanding context & purpose",
    detail: "Identifying form type, issuing authority, and requirements",
    duration: 1400,
  },
  {
    label: "Building your personalized flow",
    detail: "Tailoring each step with plain-language guidance",
    duration: 1100,
  },
]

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
      elapsed += 40
      setProgress(Math.min((elapsed / totalDuration) * 100, 100))
    }, 40)

    const runSteps = (step: number) => {
      if (step >= PARSING_STEPS.length) {
        clearInterval(progressInterval)
        setProgress(100)
        setTimeout(onComplete, 500)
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
        {/* Animated icon */}
        <div className="relative mx-auto mb-10 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-primary/10" />
          <div className="absolute inset-0 rounded-3xl animate-pulse-ring border-2 border-primary/15" />
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <FileSearch className="h-7 w-7" />
          </div>
        </div>

        {/* Title */}
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground text-balance">
            Understanding Your Document
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Analyzing context, identifying purpose, and preparing your personalized experience.
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Steps - minimal and clean */}
        <div className="space-y-2">
          {PARSING_STEPS.map((step, i) => {
            const isComplete = i < currentStep
            const isActive = i === currentStep
            return (
              <div
                key={step.label}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                  isActive
                    ? "bg-card shadow-sm border border-border"
                    : isComplete
                    ? "opacity-50"
                    : "opacity-25"
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all ${
                    isComplete
                      ? "bg-success text-success-foreground"
                      : isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {isComplete ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : isActive ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <span className="text-xs">{i + 1}</span>
                  )}
                </div>
                <div>
                  <span className={`text-sm font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.label}
                  </span>
                  {isActive && step.detail && (
                    <p className="mt-0.5 text-xs text-muted-foreground">{step.detail}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* File badge */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-lg bg-secondary/80 px-3 py-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-xs text-muted-foreground">{fileName}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
