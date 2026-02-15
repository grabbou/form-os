"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { HelpCircle } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { FormField } from "@/lib/mock-form-data"

interface FormStepRendererProps {
  fields: FormField[]
  values: Record<string, string>
  onChange: (fieldId: string, value: string) => void
}

export function FormStepRenderer({
  fields,
  values,
  onChange,
}: FormStepRendererProps) {
  return (
    <div className="space-y-6">
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          {field.type === "checkbox" ? (
            <label
              htmlFor={field.id}
              className="flex cursor-pointer items-start gap-4 rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/30 hover:bg-primary/[0.02]"
            >
              <Checkbox
                id={field.id}
                checked={values[field.id] === "true"}
                onCheckedChange={(checked) =>
                  onChange(field.id, String(checked))
                }
                className="mt-0.5"
              />
              <span className="text-sm leading-relaxed text-foreground">
                {field.label}
                {field.required && (
                  <span className="ml-1 text-destructive">*</span>
                )}
              </span>
            </label>
          ) : (
            <div>
              <div className="mb-2 flex items-center gap-1.5">
                <Label
                  htmlFor={field.id}
                  className="text-sm font-medium text-foreground"
                >
                  {field.label}
                  {field.required && (
                    <span className="ml-0.5 text-destructive">*</span>
                  )}
                </Label>
                {field.helpText && (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          className="inline-flex"
                          aria-label={`Help for ${field.label}`}
                        >
                          <HelpCircle className="h-3.5 w-3.5 text-muted-foreground hover:text-primary transition-colors" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="max-w-[280px]"
                      >
                        <p className="text-xs leading-relaxed">
                          {field.helpText}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                )}
              </div>

              {field.helpText && (
                <p className="mb-2.5 text-xs text-muted-foreground leading-relaxed">
                  {field.helpText}
                </p>
              )}

              {field.type === "select" ? (
                <Select
                  value={values[field.id] || ""}
                  onValueChange={(v) => onChange(field.id, v)}
                >
                  <SelectTrigger
                    id={field.id}
                    className="h-12 rounded-xl bg-background text-sm"
                  >
                    <SelectValue
                      placeholder={`Select ${field.label.toLowerCase()}`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options?.map((opt) => (
                      <SelectItem key={opt} value={opt}>
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === "textarea" ? (
                <Textarea
                  id={field.id}
                  placeholder={field.placeholder}
                  value={values[field.id] || ""}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className="min-h-[100px] rounded-xl bg-background text-sm"
                />
              ) : (
                <Input
                  id={field.id}
                  type={field.type === "phone" ? "tel" : field.type}
                  placeholder={field.placeholder}
                  value={values[field.id] || ""}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className="h-12 rounded-xl bg-background text-sm"
                />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
