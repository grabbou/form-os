"use client"

import { useState } from "react"
import {
  Sparkles,
  ArrowRight,
  FileText,
  Briefcase,
  Landmark,
  PenLine,
  Info,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { DETECTED_FORM } from "@/lib/mock-form-data"

interface IntentOption {
  id: string
  icon: React.ReactNode
  label: string
  description: string
}

const INTENT_OPTIONS: IntentOption[] = [
  {
    id: "new-client",
    icon: <Briefcase className="h-5 w-5" />,
    label: "Onboarding with a new client or employer",
    description:
      "You were asked to submit this form before receiving your first payment.",
  },
  {
    id: "annual-update",
    icon: <Landmark className="h-5 w-5" />,
    label: "Annual update for an existing relationship",
    description:
      "Your bank, broker, or employer asked for an updated copy for the new fiscal year.",
  },
  {
    id: "correction",
    icon: <PenLine className="h-5 w-5" />,
    label: "Correcting previously submitted information",
    description:
      "You need to fix a name, address, or TIN on a form you already sent.",
  },
]

interface IntentScreenProps {
  onConfirm: (intentId: string, notes: string) => void
}

export function IntentScreen({ onConfirm }: IntentScreenProps) {
  const [selected, setSelected] = useState("new-client")
  const [notes, setNotes] = useState("")

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-xl animate-fade-in">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground text-balance">
            Based on your document, we think you want to...
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <span>
              We detected a{" "}
              <span className="font-medium text-foreground">
                {DETECTED_FORM.formCode}
              </span>{" "}
              form.
            </span>
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex cursor-help items-center gap-1 rounded-md bg-primary/8 px-1.5 py-0.5 text-xs font-medium text-primary">
                    <Info className="h-3 w-3" />
                    Likely requested by your employer
                  </span>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-[260px]">
                  <p className="text-xs leading-relaxed">
                    Companies commonly request the W-9 before issuing your first
                    payment or at the start of a fiscal year.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Grouped intent options */}
        <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
          {INTENT_OPTIONS.map((option, index) => {
            const isSelected = selected === option.id
            const isLast = index === INTENT_OPTIONS.length - 1
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelected(option.id)}
                className={`group flex w-full items-start gap-4 px-5 py-4 text-left transition-all ${
                  !isLast ? "border-b border-border/60" : ""
                } ${
                  isSelected
                    ? "bg-primary/[0.04]"
                    : "hover:bg-secondary/30"
                }`}
              >
                {/* Radio indicator */}
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <div
                    className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 transition-colors ${
                      isSelected
                        ? "border-primary"
                        : "border-muted-foreground/25 group-hover:border-muted-foreground/40"
                    }`}
                  >
                    {isSelected && (
                      <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                    )}
                  </div>
                </div>

                {/* Icon */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary/60 text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {option.icon}
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-foreground">
                    {option.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                    {option.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Custom instructions textarea */}
        <div className="mb-8 rounded-xl border border-border bg-card px-5 py-4">
          <div className="mb-2.5 flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">
              Anything else we should know?
            </p>
          </div>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. I only need to update my address, the rest is the same as last year..."
            className="min-h-[72px] resize-none rounded-lg border-border/50 bg-secondary/30 text-sm placeholder:text-muted-foreground/50 focus-visible:ring-1 focus-visible:ring-primary/30"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Optional. This helps us skip fields you do not need and pre-fill
            what we can.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={() => onConfirm(selected, notes)}
            size="lg"
            className="gap-2.5 rounded-xl px-8 text-base"
          >
            Confirm and continue
            <ArrowRight className="h-4 w-4" />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            You can always change your answers later.
          </p>
        </div>
      </div>
    </div>
  )
}
