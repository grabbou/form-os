"use client"

import { useState } from "react"
import {
  User,
  MapPin,
  Briefcase,
  FileText,
  Check,
  Download,
  Edit2,
  Loader2,
  FileDown,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { MOCK_FORM_STEPS } from "@/lib/mock-form-data"

const ICON_MAP: Record<string, React.ElementType> = {
  user: User,
  "map-pin": MapPin,
  briefcase: Briefcase,
  "file-text": FileText,
}

// Sample filled data for the summary
const SAMPLE_DATA: Record<string, string> = {
  firstName: "Jane",
  lastName: "Doe",
  dob: "1990-03-15",
  ssn: "6789",
  email: "jane.doe@example.com",
  phone: "(555) 234-5678",
  street: "742 Evergreen Terrace",
  apt: "Suite 200",
  city: "San Francisco",
  state: "California",
  zip: "94102",
  residencySince: "2021-06-01",
  employmentStatus: "Full-Time Employee",
  employer: "Acme Corp",
  jobTitle: "Product Manager",
  annualIncome: "125000",
  startDate: "2022-01-15",
  purpose: "Personal Loan",
  amount: "50000",
  notes: "Looking to consolidate existing debts.",
  consent: "true",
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
    if (fieldId === "annualIncome" || fieldId === "amount") {
      return `$${Number(value).toLocaleString()}`
    }
    if (fieldId === "consent") return value === "true" ? "Confirmed" : "Not confirmed"
    if (fieldId === "ssn") return `***-**-${value}`
    if (value.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return new Date(value + "T00:00:00").toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }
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
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onEdit} className="gap-2">
              <Edit2 className="h-3.5 w-3.5" />
              Edit
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-8 md:px-6">
          {/* Summary title */}
          <div className="mb-8 text-center animate-fade-in">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10">
              <Check className="h-7 w-7 text-success" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">Application Summary</h1>
            <p className="text-sm text-muted-foreground">
              All {MOCK_FORM_STEPS.reduce((sum, s) => sum + s.fields.length, 0)} fields have been completed. Review below.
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
                  style={{ animationDelay: `${stepIdx * 100}ms` }}
                >
                  <div className="flex items-center gap-3 border-b border-border bg-secondary/30 px-5 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                  </div>
                  <div className="divide-y divide-border">
                    {step.fields.map((field) => (
                      <div key={field.id} className="flex items-start justify-between gap-4 px-5 py-3">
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
          <div className="mt-8 animate-fade-in" style={{ animationDelay: "400ms" }}>
            {exported ? (
              <div className="rounded-2xl border border-success/30 bg-success/5 p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-success text-success-foreground">
                  <FileDown className="h-6 w-6" />
                </div>
                <h3 className="mb-1 text-lg font-bold text-foreground">PDF Generated Successfully</h3>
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
                  Generate a filled PDF with all your responses mapped to the original form fields.
                </p>
                <Button onClick={handleExport} disabled={isExporting} size="lg" className="gap-2 px-8">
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
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Shield className="h-3 w-3" />
                  <span>Document encrypted with AES-256</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
