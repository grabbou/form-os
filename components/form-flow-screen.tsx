"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  User,
  MapPin,
  Tag,
  FileText,
  Shield,
  Pen,
  Building,
  Check,
  Info,
  HelpCircle,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { MOCK_FORM_STEPS } from "@/lib/mock-form-data"
import { FormStepRenderer } from "@/components/form-step-renderer"
import { QAPanel } from "@/components/qa-panel"

const ICON_MAP: Record<string, React.ElementType> = {
  user: User,
  "map-pin": MapPin,
  tag: Tag,
  "file-text": FileText,
  shield: Shield,
  pen: Pen,
  building: Building,
}

interface FormFlowScreenProps {
  onComplete: (values: Record<string, string>) => void
}

export function FormFlowScreen({ onComplete }: FormFlowScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [qaOpen, setQaOpen] = useState(false)
  const [showWhy, setShowWhy] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const step = MOCK_FORM_STEPS[currentStep]
  const isLastKnownStep = currentStep === MOCK_FORM_STEPS.length - 1

  const handleFieldChange = (fieldId: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }))
  }

  const handleNext = () => {
    setShowWhy(false)
    if (currentStep < MOCK_FORM_STEPS.length - 1) {
      setCurrentStep((s) => s + 1)
    } else {
      onComplete(formValues)
    }
  }

  const handleBack = () => {
    setShowWhy(false)
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  const goToStep = (idx: number) => {
    if (idx < currentStep) {
      // Revert: clear form values for all steps after the target
      const fieldsToClear = MOCK_FORM_STEPS.slice(idx + 1).flatMap((s) =>
        s.fields.map((f) => f.id)
      )
      setFormValues((prev) => {
        const next = { ...prev }
        fieldsToClear.forEach((id) => delete next[id])
        return next
      })
      setCurrentStep(idx)
      setShowWhy(false)
      setMobileNavOpen(false)
    }
  }

  const StepIcon = ICON_MAP[step.icon] || FileText

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop vertical tabs sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-border bg-card">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">W-9 Form</p>
            <p className="text-[11px] text-muted-foreground">IRS Tax Identification</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Sections</p>
          <div className="relative">
            <ul className="flex flex-col gap-1">
              {MOCK_FORM_STEPS.map((s, i) => {
                const Ic = ICON_MAP[s.icon] || FileText
                const isCurrent = i === currentStep
                const isCompleted = i < currentStep
                const isFuture = i > currentStep

                return (
                  <li key={s.id}>
                    <button
                      onClick={() => goToStep(i)}
                      disabled={isFuture}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isCurrent
                          ? "bg-primary/10 text-primary"
                          : isCompleted
                            ? "text-foreground hover:bg-secondary/80 cursor-pointer"
                            : "text-muted-foreground/40 cursor-default"
                      }`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                          isCurrent
                            ? "bg-primary text-primary-foreground"
                            : isCompleted
                              ? "bg-success/10 text-success"
                              : "bg-secondary/60 text-muted-foreground/25"
                        }`}
                      >
                        {isCompleted ? <Check className="h-3.5 w-3.5" /> : <Ic className="h-3.5 w-3.5" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`text-sm leading-snug truncate ${isCurrent ? "font-semibold" : isCompleted ? "font-medium" : "font-normal"}`}>
                          {s.title}
                        </p>
                        {(isCurrent || isCompleted) && (
                          <p className="text-[11px] text-muted-foreground truncate">{s.subtitle}</p>
                        )}
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* Gradient fade over future steps */}
            {currentStep < MOCK_FORM_STEPS.length - 1 && (
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
                style={{
                  height: `${Math.max(0, ((MOCK_FORM_STEPS.length - 1 - currentStep) / MOCK_FORM_STEPS.length) * 100)}%`,
                  background: "linear-gradient(to bottom, transparent 0%, hsl(var(--card)) 85%)",
                }}
              />
            )}
          </div>

          {/* Subtle hint */}
          <div className="mt-4 flex items-center gap-2 px-2">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[10px] text-muted-foreground/50">Adapts as you go</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile header with dropdown */}
        <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <FileText className="h-4 w-4" />
              </div>
              <p className="text-sm font-semibold text-foreground">W-9 Form</p>
            </div>
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <StepIcon className="h-3.5 w-3.5 text-primary" />
              {step.title}
              <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${mobileNavOpen ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Mobile dropdown nav */}
          {mobileNavOpen && (
            <div className="relative border-t border-border bg-card px-3 py-2">
              {MOCK_FORM_STEPS.map((s, i) => {
                const Ic = ICON_MAP[s.icon] || FileText
                const isCurrent = i === currentStep
                const isCompleted = i < currentStep
                const isFuture = i > currentStep

                return (
                  <button
                    key={s.id}
                    onClick={() => goToStep(i)}
                    disabled={isFuture}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                      isCurrent
                        ? "bg-primary/10 text-primary"
                        : isCompleted
                          ? "text-foreground hover:bg-secondary/80"
                          : "text-muted-foreground/30 cursor-default"
                    }`}
                  >
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                        isCurrent
                          ? "bg-primary text-primary-foreground"
                          : isCompleted
                            ? "bg-success/10 text-success"
                            : "bg-secondary/60 text-muted-foreground/20"
                      }`}
                    >
                      {isCompleted ? <Check className="h-3 w-3" /> : <Ic className="h-3 w-3" />}
                    </div>
                    <span className={`text-sm truncate ${isCurrent ? "font-semibold" : isCompleted ? "font-medium" : "font-normal"}`}>
                      {s.title}
                    </span>
                  </button>
                )
              })}

              {/* Gradient fade for mobile too */}
              {currentStep < MOCK_FORM_STEPS.length - 1 && (
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 rounded-b-lg"
                  style={{
                    height: `${Math.max(0, ((MOCK_FORM_STEPS.length - 1 - currentStep) / MOCK_FORM_STEPS.length) * 90)}%`,
                    background: "linear-gradient(to bottom, transparent 0%, hsl(var(--card)) 90%)",
                  }}
                />
              )}
            </div>
          )}
        </header>

        {/* Form content */}
        <main className="flex-1">
          <div className="mx-auto max-w-xl px-4 py-8 md:px-6 md:py-12">
            {/* Step header */}
            <div className="mb-6" key={step.id}>
              <span className="mb-3 inline-block rounded-md bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                {step.subtitle}
              </span>

              <div className="flex items-start gap-4 mb-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <StepIcon className="h-5 w-5" />
                </div>
                <div className="pt-0.5">
                  <h2 className="text-xl font-bold text-foreground leading-tight text-balance">{step.title}</h2>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Context note */}
              {step.contextNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-primary/15 bg-primary/[0.03] px-4 py-3 mb-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {step.contextNote}
                  </p>
                </div>
              )}

              {/* Why we ask */}
              {step.whyWeAsk && (
                <button
                  onClick={() => setShowWhy(!showWhy)}
                  className="flex items-center gap-1.5 text-xs font-medium text-primary/70 hover:text-primary transition-colors"
                >
                  <HelpCircle className="h-3 w-3" />
                  {showWhy ? "Hide explanation" : "Why do we ask this?"}
                </button>
              )}
              {showWhy && step.whyWeAsk && (
                <div className="mt-2 animate-fade-in rounded-xl bg-secondary/60 px-4 py-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {step.whyWeAsk}
                  </p>
                </div>
              )}
            </div>

            {/* Form card */}
            <div className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <FormStepRenderer
                fields={step.fields}
                values={formValues}
                onChange={handleFieldChange}
              />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button onClick={handleNext} className="gap-2 px-6">
                {isLastKnownStep ? (
                  <>
                    Review & Submit
                    <Check className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </main>
      </div>

      {/* Q&A floating panel */}
      <QAPanel isOpen={qaOpen} onToggle={() => setQaOpen(!qaOpen)} />
    </div>
  )
}
