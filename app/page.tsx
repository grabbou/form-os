"use client"

import { useState, useCallback } from "react"
import { UploadScreen } from "@/components/upload-screen"
import { ParsingScreen } from "@/components/parsing-screen"
import { FormFlowScreen } from "@/components/form-flow-screen"
import { SummaryScreen } from "@/components/summary-screen"

type AppState = "upload" | "parsing" | "form" | "summary"

export default function Page() {
  const [state, setState] = useState<AppState>("upload")
  const [fileName, setFileName] = useState("")
  const [formValues, setFormValues] = useState<Record<string, string>>({})

  const handleUpload = useCallback((name: string) => {
    setFileName(name)
    setState("parsing")
  }, [])

  const handleParsingComplete = useCallback(() => {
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
    // PDF export handled in summary screen
  }, [])

  switch (state) {
    case "upload":
      return <UploadScreen onUpload={handleUpload} />
    case "parsing":
      return <ParsingScreen fileName={fileName} onComplete={handleParsingComplete} />
    case "form":
      return <FormFlowScreen onComplete={handleFormComplete} />
    case "summary":
      return <SummaryScreen values={formValues} onEdit={handleEdit} onExport={handleExport} />
    default:
      return null
  }
}
