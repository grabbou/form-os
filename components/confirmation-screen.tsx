"use client"

import {
  FileText,
  Clock,
  CheckCircle2,
  ArrowRight,
  Building2,
  ListChecks,
  Info,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DETECTED_FORM } from "@/lib/mock-form-data"

interface ConfirmationScreenProps {
  onProceed: () => void
}

export function ConfirmationScreen({ onProceed }: ConfirmationScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-xl animate-fade-in">
        {/* Success badge */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10">
            <CheckCircle2 className="h-7 w-7 text-success" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground text-balance">
            We identified your document
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Here is what we found. Confirm the details below to start your personalized fill experience.
          </p>
        </div>

        {/* Form identity card */}
        <div className="mb-4 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {/* Header */}
          <div className="flex items-start gap-4 border-b border-border bg-secondary/30 px-6 py-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <FileText className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                  {DETECTED_FORM.formCode}
                </span>
                <span className="text-xs text-muted-foreground">{DETECTED_FORM.issuer}</span>
              </div>
              <h2 className="text-base font-semibold text-foreground leading-snug">
                {DETECTED_FORM.formType}
              </h2>
            </div>
          </div>

          {/* Purpose */}
          <div className="border-b border-border px-6 py-4">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Purpose
                </p>
                <p className="text-sm leading-relaxed text-foreground">{DETECTED_FORM.purpose}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
            <div className="px-5 py-4 text-center">
              <div className="mb-1 flex items-center justify-center text-muted-foreground">
                <ListChecks className="h-3.5 w-3.5" />
              </div>
              <p className="text-lg font-bold text-foreground">{DETECTED_FORM.detectedFields}</p>
              <p className="text-xs text-muted-foreground">Fields</p>
            </div>
            <div className="px-5 py-4 text-center">
              <div className="mb-1 flex items-center justify-center text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </div>
              <p className="text-lg font-bold text-foreground">{DETECTED_FORM.requiredFields}</p>
              <p className="text-xs text-muted-foreground">Required</p>
            </div>
            <div className="px-5 py-4 text-center">
              <div className="mb-1 flex items-center justify-center text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
              </div>
              <p className="text-lg font-bold text-foreground">{DETECTED_FORM.estimatedTime}</p>
              <p className="text-xs text-muted-foreground">Est. Time</p>
            </div>
          </div>

          {/* Key requirements */}
          <div className="px-6 py-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              You will need
            </p>
            <ul className="space-y-2.5">
              {DETECTED_FORM.keyRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-foreground leading-relaxed">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Smart context hint */}
        <div className="mb-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Likely requested by your employer or client
              </p>
              <p className="text-xs text-muted-foreground">
                Companies use the W-9 before issuing your first payment or at the start of a fiscal year.
              </p>
            </div>
          </div>
        </div>

        {/* Personalization hint */}
        <div className="mb-8 rounded-2xl border border-primary/15 bg-primary/[0.03] px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                We have prepared a personalized flow for you
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Each step is tailored to this specific form with plain-language explanations, contextual help, and an AI assistant you can ask questions at any point.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button onClick={onProceed} size="lg" className="gap-2.5 px-8 text-base">
            Start Filling
            <ArrowRight className="h-4 w-4" />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            You can edit any field and ask questions at every step.
          </p>
        </div>
      </div>
    </div>
  )
}
