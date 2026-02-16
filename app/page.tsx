"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { ParsingScreen } from "@/components/parsing-screen"
import { UploadScreen } from "@/components/upload-screen"
import type { IntentSessionResponse } from "@/lib/ai/contracts"

type AppState = "upload" | "parsing"

async function requestIntentSession(file: File): Promise<IntentSessionResponse> {
  const formData = new FormData()
  formData.append("file", file)

  const response = await fetch("/api/intent-options", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as
      | { error?: string; details?: string }
      | null
    throw new Error(
      payload?.details || payload?.error || "Failed to generate intent options.",
    )
  }

  return (await response.json()) as IntentSessionResponse
}

export default function Page() {
  const router = useRouter()
  const [state, setState] = useState<AppState>("upload")
  const [errorMessage, setErrorMessage] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [parsingAnimationDone, setParsingAnimationDone] = useState(false)
  const [uploadedFileName, setUploadedFileName] = useState("")
  const [sessionId, setSessionId] = useState("")

  const handleUpload = useCallback(async (file: File) => {
    setErrorMessage("")
    setIsUploading(true)
    setParsingAnimationDone(false)
    setUploadedFileName(file.name)
    setSessionId("")
    setState("parsing")

    try {
      const session = await requestIntentSession(file)
      setSessionId(session.sessionId)
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to process form upload.",
      )
      setState("upload")
    } finally {
      setIsUploading(false)
    }
  }, [])

  const handleParsingComplete = useCallback(() => {
    setParsingAnimationDone(true)
  }, [])

  useEffect(() => {
    if (state !== "parsing") return
    if (!parsingAnimationDone) return
    if (!sessionId) return

    router.push(`/session/${sessionId}/intent`)
  }, [parsingAnimationDone, router, sessionId, state])

  if (state === "parsing") {
    return (
      <ParsingScreen
        fileName={uploadedFileName || "Preparing form..."}
        onComplete={handleParsingComplete}
      />
    )
  }

  return (
    <UploadScreen
      onUpload={handleUpload}
      isUploading={isUploading}
      errorMessage={errorMessage}
    />
  )
}
