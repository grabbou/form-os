"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HelpCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { FormField } from "@/lib/mock-form-data"

interface FormStepRendererProps {
  fields: FormField[]
  values: Record<string, string>
  onChange: (fieldId: string, value: string) => void
}

export function FormStepRenderer({ fields, values, onChange }: FormStepRendererProps) {
  return (
    <div className="space-y-5">
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          {field.type === "checkbox" ? (
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
              <Checkbox
                id={field.id}
                checked={values[field.id] === "true"}
                onCheckedChange={(checked) => onChange(field.id, String(checked))}
                className="mt-0.5"
              />
              <Label htmlFor={field.id} className="cursor-pointer text-sm leading-relaxed text-foreground">
                {field.label}
                {field.required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            </div>
          ) : (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5">
                <Label htmlFor={field.id} className="text-sm font-medium text-foreground">
                  {field.label}
                  {field.required && <span className="ml-0.5 text-destructive">*</span>}
                </Label>
                {field.helpText && (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="h-3.5 w-3.5 cursor-help text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent side="right" className="max-w-xs">
                        <p className="text-xs">{field.helpText}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                )}
              </div>

              {field.type === "select" ? (
                <Select value={values[field.id] || ""} onValueChange={(v) => onChange(field.id, v)}>
                  <SelectTrigger id={field.id} className="h-11 rounded-xl bg-card">
                    <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options?.map((opt) => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === "textarea" ? (
                <Textarea
                  id={field.id}
                  placeholder={field.placeholder}
                  value={values[field.id] || ""}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className="min-h-[100px] rounded-xl bg-card"
                />
              ) : (
                <Input
                  id={field.id}
                  type={field.type === "phone" ? "tel" : field.type}
                  placeholder={field.placeholder}
                  value={values[field.id] || ""}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className="h-11 rounded-xl bg-card"
                />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
