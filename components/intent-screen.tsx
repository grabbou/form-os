"use client"

import { useState } from "react"
import { ArrowRight, FileText, Info, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { IntentOption, ParsedForm } from "@/lib/ai/contracts"

interface IntentScreenProps {
  parsedForm: ParsedForm
  options: IntentOption[]
  assistantMessage: string
  isLoading: boolean
  onConfirm: (intent: string) => void
}

export function IntentScreen({
  parsedForm,
  options,
  assistantMessage,
  isLoading,
  onConfirm,
}: IntentScreenProps) {
  const [selected, setSelected] = useState<string>("")
  const [customIntent, setCustomIntent] = useState("")

  const selectedIntent = options.find((option) => option.id === selected)
  const canSubmit = selected === "custom" ? customIntent.trim().length > 0 : Boolean(selectedIntent)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-xl animate-fade-in">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground text-balance">
            Confirm your intent before we ask questions
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <span>
              Uploaded: <span className="font-medium text-foreground">{parsedForm.fileName}</span>
            </span>
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex cursor-help items-center gap-1 rounded-md bg-primary/8 px-1.5 py-0.5 text-xs font-medium text-primary">
                    <Info className="h-3 w-3" />
                    AI generated
                  </span>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-[280px]">
                  <p className="text-xs leading-relaxed">
                    Intents are generated from the uploaded form context. You can also type your own intent.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="mb-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
          <p className="text-sm text-foreground">
            {assistantMessage || "Pick the closest intent and continue."}
          </p>
        </div>

        <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
          {options.map((option, index) => {
            const isSelected = selected === option.id
            const isLast = index === options.length - 1

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelected(option.id)}
                disabled={isLoading}
                className={`group flex w-full items-start gap-4 px-5 py-4 text-left transition-all ${
                  !isLast ? "border-b border-border/60" : ""
                } ${isSelected ? "bg-primary/[0.04]" : "hover:bg-secondary/30"}`}
              >
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <div
                    className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 transition-colors ${
                      isSelected
                        ? "border-primary"
                        : "border-muted-foreground/25 group-hover:border-muted-foreground/40"
                    }`}
                  >
                    {isSelected ? <div className="h-2.5 w-2.5 rounded-full bg-primary" /> : null}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-foreground">{option.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                    {option.description}
                  </p>
                </div>
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => setSelected("custom")}
            className={`group flex w-full items-start gap-4 px-5 py-4 text-left transition-all hover:bg-secondary/30 ${
              selected === "custom" ? "bg-primary/[0.04]" : ""
            }`}
          >
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
              <div
                className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 transition-colors ${
                  selected === "custom"
                    ? "border-primary"
                    : "border-muted-foreground/25 group-hover:border-muted-foreground/40"
                }`}
              >
                {selected === "custom" ? <div className="h-2.5 w-2.5 rounded-full bg-primary" /> : null}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug text-foreground">Custom intent</p>
              <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                Write your own intent if needed.
              </p>
            </div>
          </button>
        </div>

        {selected === "custom" ? (
          <div className="mb-6 rounded-xl border border-border bg-card px-5 py-4">
            <div className="mb-2.5 flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">Custom intent</p>
            </div>
            <Input
              value={customIntent}
              onChange={(event) => setCustomIntent(event.target.value)}
              placeholder="e.g. only update my mailing address and TIN"
              className="h-11 rounded-lg border-border/50 bg-secondary/30 text-sm"
            />
          </div>
        ) : null}

        <div className="text-center">
          <Button
            onClick={() => {
              const resolvedIntent =
                selected === "custom" ? customIntent.trim() : (selectedIntent?.label ?? "")
              onConfirm(resolvedIntent)
            }}
            size="lg"
            disabled={!canSubmit}
            className="gap-2.5 rounded-xl px-8 text-base"
          >
            Start dynamic interview
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
