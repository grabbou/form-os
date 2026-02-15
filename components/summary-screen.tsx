"use client"

import { useState } from "react"
import {
  User,
  MapPin,
  Tag,
  FileText,
  Shield,
  Pen,
  Building,
  Check,
  Download,
  Edit2,
  Loader2,
  FileDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { MOCK_FORM_STEPS } from "@/lib/mock-form-data"

const ICON_MAP: Record<string, React.ElementType> = {
  user: User,
  "map-pin": MapPin,
  tag: Tag,
  "file-text": FileText,
  shield: Shield,
  pen: Pen,
  building: Building,
}

const SAMPLE_DATA: Record<string, string> = {
  legalName: "Jane M. Doe",
  businessName: "Doe Consulting LLC",
  taxClassification: "Individual / Sole Proprietor",
  address: "742 Evergreen Terrace, Suite 200",
  cityStateZip: "San Francisco, CA 94102",
  tinType: "Social Security Number (SSN)",
  tin: "***-**-6789",
  certify: "true",
}

interface SummaryScreenProps {
  values: Record<string, string>
  onEdit: () => void
  onExport: () => void
}

export function SummaryScreen({ values, onEdit, onExport }: SummaryScreenProps) {
  const [isExporting, setIsExporting] = useState(false)
  const [exported, setExported] = useState(false)

  const displayValues = { ...SAMPLE_DATA, ...values }

  const handleExport = () => {
    setIsExporting(true)
    setTimeout(() => {
      setIsExporting(false)
      setExported(true)
      onExport()
    }, 2500)
  }

  const formatValue = (fieldId: string, value: string) => {
    if (!value || value === "undefined") return "Not provided"
    if (fieldId === "certify") return value === "true" ? "Confirmed" : "Not confirmed"
    if (fieldId === "tin" && !value.startsWith("*")) return `***-**-${value.slice(-4)}`
    return value
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success text-success-foreground">
              <Check className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Form Complete</p>
              <p className="text-xs text-muted-foreground">Review your responses before exporting</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onEdit} className="gap-2">
            <Edit2 className="h-3.5 w-3.5" />
            Edit
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-xl px-4 py-8 md:px-6">
          {/* Summary title */}
          <div className="mb-8 text-center animate-fade-in">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10">
              <Check className="h-7 w-7 text-success" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">W-9 Summary</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All sections have been completed. Review your entries below, then export your filled form.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            {MOCK_FORM_STEPS.map((step, stepIdx) => {
              const Icon = ICON_MAP[step.icon] || FileText
              return (
                <div
                  key={step.id}
                  className="animate-fade-in overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                  style={{ animationDelay: `${stepIdx * 80}ms` }}
                >
                  <div className="flex items-center gap-3 border-b border-border bg-secondary/30 px-5 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                      <p className="text-[10px] text-muted-foreground">{step.subtitle}</p>
                    </div>
                  </div>
                  <div className="divide-y divide-border">
                    {step.fields.map((field) => (
                      <div
                        key={field.id}
                        className="flex items-start justify-between gap-4 px-5 py-3"
                      >
                        <span className="text-sm text-muted-foreground">{field.label}</span>
                        <span className="text-right text-sm font-medium text-foreground">
                          {formatValue(field.id, displayValues[field.id])}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Export section */}
          <div className="mt-8 animate-fade-in" style={{ animationDelay: "500ms" }}>
            {exported ? (
              <div className="rounded-2xl border border-success/30 bg-success/5 p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-success text-success-foreground">
                  <FileDown className="h-6 w-6" />
                </div>
                <h3 className="mb-1 text-lg font-bold text-foreground">
                  PDF Generated Successfully
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Your completed W-9 form has been exported and is ready for download.
                </p>
                <Button className="gap-2">
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FileDown className="h-6 w-6" />
                </div>
                <h3 className="mb-1 text-lg font-bold text-foreground">Ready to Export</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Generate a filled PDF with your responses mapped to the official IRS W-9 form layout.
                </p>
                <Button
                  onClick={handleExport}
                  disabled={isExporting}
                  size="lg"
                  className="gap-2 px-8"
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <FileDown className="h-4 w-4" />
                      Export as PDF
                    </>
                  )}
                </Button>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Shield className="h-3 w-3" />
                  <span>Document encrypted with AES-256</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
