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

  const step = MOCK_FORM_STEPS[currentStep]
  const completedSteps = currentStep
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

  const StepIcon = ICON_MAP[step.icon] || FileText

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">W-9 Form</p>
              <p className="text-xs text-muted-foreground">IRS Tax Identification</p>
            </div>
          </div>
          {/* Dynamic progress: shows completed count, no fixed total */}
          <div className="flex items-center gap-2">
            {completedSteps > 0 && (
              <span className="flex items-center gap-1 text-xs text-success font-medium">
                <Check className="h-3 w-3" />
                {completedSteps} done
              </span>
            )}
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
              {step.subtitle}
            </span>
          </div>
        </div>
        {/* Soft progress bar: indeterminate-style, grows but doesn't promise a total */}
        <div className="h-1 bg-secondary">
          <div
            className="h-full rounded-r-full bg-primary transition-all duration-700 ease-out"
            style={{ width: isLastKnownStep ? "95%" : `${Math.min(15 + completedSteps * 18, 85)}%` }}
          />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">
        <div className="mx-auto max-w-xl px-4 py-8 md:px-6 md:py-12">
          {/* Completed step breadcrumb chips */}
          {completedSteps > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {MOCK_FORM_STEPS.slice(0, completedSteps).map((s, i) => {
                const Ic = ICON_MAP[s.icon] || FileText
                return (
                  <button
                    key={s.id}
                    onClick={() => { setCurrentStep(i); setShowWhy(false) }}
                    className="flex items-center gap-1.5 rounded-full border border-success/20 bg-success/5 px-2.5 py-1 text-xs font-medium text-success transition-colors hover:bg-success/10"
                  >
                    <Ic className="h-3 w-3" />
                    {s.title.length > 24 ? s.title.slice(0, 22) + "..." : s.title}
                    <Check className="h-3 w-3" />
                  </button>
                )
              })}
              {/* Active indicator */}
              <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                <StepIcon className="h-3 w-3" />
                Current
              </span>
            </div>
          )}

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
                <h2 className="text-xl font-bold text-foreground leading-tight">{step.title}</h2>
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

            {/* Why we ask - collapsible */}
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
          <div
            className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
            key={`form-${step.id}`}
          >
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

      {/* Q&A floating panel */}
      <QAPanel isOpen={qaOpen} onToggle={() => setQaOpen(!qaOpen)} />
    </div>
  )
}
