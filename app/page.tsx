"use client"

import { useState, useCallback } from "react"
import { UploadScreen } from "@/components/upload-screen"
import { ParsingScreen } from "@/components/parsing-screen"
import { IntentScreen } from "@/components/intent-screen"
import { ConfirmationScreen } from "@/components/confirmation-screen"
import { FormFlowScreen } from "@/components/form-flow-screen"
import { SummaryScreen } from "@/components/summary-screen"

type AppState = "upload" | "parsing" | "intent" | "confirmation" | "form" | "summary"

export default function Page() {
  const [state, setState] = useState<AppState>("upload")
  const [fileName, setFileName] = useState("")
  const [formValues, setFormValues] = useState<Record<string, string>>({})

  const handleUpload = useCallback((name: string) => {
    setFileName(name)
    setState("parsing")
  }, [])

  const handleParsingComplete = useCallback(() => {
    setState("intent")
  }, [])

  const handleIntentConfirm = useCallback((_intentId: string, _notes: string) => {
    setState("confirmation")
  }, [])

  const handleConfirmProceed = useCallback(() => {
    setState("form")
  }, [])

  const handleFormComplete = useCallback((values: Record<string, string>) => {
    setFormValues(values)
    setState("summary")
  }, [])

  const handleEdit = useCallback(() => {
    setState("form")
  }, [])

  const handleExport = useCallback(() => {
    // PDF export handled inside summary screen
  }, [])

  switch (state) {
    case "upload":
      return <UploadScreen onUpload={handleUpload} />
    case "parsing":
      return <ParsingScreen fileName={fileName} onComplete={handleParsingComplete} />
    case "intent":
      return <IntentScreen onConfirm={handleIntentConfirm} />
    case "confirmation":
      return <ConfirmationScreen onProceed={handleConfirmProceed} />
    case "form":
      return <FormFlowScreen onComplete={handleFormComplete} />
    case "summary":
      return <SummaryScreen values={formValues} onEdit={handleEdit} onExport={handleExport} />
    default:
      return null
  }
}
