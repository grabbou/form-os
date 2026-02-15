"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  User,
  MapPin,
  Briefcase,
  FileText,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MOCK_FORM_STEPS } from "@/lib/mock-form-data"
import { FormStepRenderer } from "@/components/form-step-renderer"
import { QAPanel } from "@/components/qa-panel"

const ICON_MAP: Record<string, React.ElementType> = {
  user: User,
  "map-pin": MapPin,
  briefcase: Briefcase,
  "file-text": FileText,
}

interface FormFlowScreenProps {
  onComplete: (values: Record<string, string>) => void
}

export function FormFlowScreen({ onComplete }: FormFlowScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [qaOpen, setQaOpen] = useState(false)

  const step = MOCK_FORM_STEPS[currentStep]
  const totalSteps = MOCK_FORM_STEPS.length
  const progress = ((currentStep + 1) / totalSteps) * 100

  const handleFieldChange = (fieldId: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1)
    } else {
      onComplete(formValues)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  const StepIcon = ICON_MAP[step.icon] || FileText

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top nav bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">FormFlow AI</p>
              <p className="text-xs text-muted-foreground">W-9 Tax Form 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-muted-foreground">
              Step {currentStep + 1} of {totalSteps}
            </span>
          </div>
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </header>

      {/* Main content */}
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-8 md:px-6">
          {/* Step indicator pills */}
          <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
            {MOCK_FORM_STEPS.map((s, i) => {
              const Icon = ICON_MAP[s.icon] || FileText
              const isActive = i === currentStep
              const isComplete = i < currentStep
              return (
                <button
                  key={s.id}
                  onClick={() => i <= currentStep && setCurrentStep(i)}
                  disabled={i > currentStep}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : isComplete
                      ? "bg-success/10 text-success cursor-pointer hover:bg-success/20"
                      : "bg-secondary text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  {isComplete ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <Icon className="h-3 w-3" />
                  )}
                  <span className="hidden sm:inline">{s.title}</span>
                </button>
              )
            })}
          </div>

          {/* Step header */}
          <div className="mb-6 animate-fade-in" key={step.id}>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <StepIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{step.title}</h2>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          </div>

          {/* Form fields */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm md:p-7" key={`form-${step.id}`}>
            <FormStepRenderer
              fields={step.fields}
              values={formValues}
              onChange={handleFieldChange}
            />
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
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
              {currentStep === totalSteps - 1 ? "Review & Submit" : "Continue"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>

      {/* Q&A floating panel */}
      <QAPanel isOpen={qaOpen} onToggle={() => setQaOpen(!qaOpen)} />
    </div>
  )
}
