"use client"

import { useCallback, useRef, useState } from "react"
import { FileText, Shield, Sparkles, Upload, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"

interface UploadScreenProps {
  onUpload: (file: File) => void
  isUploading?: boolean
  errorMessage?: string
}

export function UploadScreen({
  onUpload,
  isUploading = false,
  errorMessage = "",
}: UploadScreenProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      setIsDragging(false)

      if (isUploading) return

      const file = event.dataTransfer.files[0]
      if (file) onUpload(file)
    },
    [isUploading, onUpload],
  )

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (file) onUpload(file)
      event.target.value = ""
    },
    [onUpload],
  )

  const handleFileSelect = useCallback(() => {
    if (!isUploading) fileInputRef.current?.click()
  }, [isUploading])

  const handleSampleFile = useCallback(() => {
    if (isUploading) return

    const sampleFile = new File(["sample"], "sample-form.pdf", {
      type: "application/pdf",
    })

    onUpload(sampleFile)
  }, [isUploading, onUpload])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="mx-auto w-full max-w-2xl animate-fade-in">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-primary/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Form Processing</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Upload your form,</span>
            <br />
            <span className="text-primary">we handle the flow.</span>
          </h1>
          <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground">
            Upload a PDF form, set intent, then complete dynamic sections generated and streamed by AI.
          </p>
        </div>

        {errorMessage ? (
          <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3">
            <p className="text-sm text-destructive">{errorMessage}</p>
          </div>
        ) : null}

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleFileSelect}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") handleFileSelect()
          }}
          aria-label="Upload a PDF document"
          className={`group relative rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
            isUploading
              ? "cursor-wait border-primary/40 bg-primary/5"
              : isDragging
                ? "cursor-pointer border-primary bg-primary/5 shadow-lg shadow-primary/10"
                : "cursor-pointer border-border bg-card hover:border-primary/50 hover:bg-primary/[0.02] hover:shadow-md"
          }`}
        >
          <div
            className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
              isDragging
                ? "bg-primary text-primary-foreground scale-110"
                : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
            }`}
          >
            <Upload className="h-7 w-7" />
          </div>
          <p className="mb-2 text-lg font-semibold text-foreground">
            {isUploading ? "Uploading and parsing..." : isDragging ? "Release to upload" : "Drag & drop your PDF here"}
          </p>
          <p className="mb-5 text-sm text-muted-foreground">or click to browse files</p>
          <Button variant="outline" size="sm" className="pointer-events-none">
            <FileText className="mr-2 h-4 w-4" />
            Select PDF
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">Supports PDF files up to 25 MB</p>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={handleSampleFile}
            disabled={isUploading}
            className="text-sm font-medium text-primary underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
          >
            Try with a sample form instead
          </button>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6">
          {[
            { icon: Zap, label: "JSON Streaming", desc: "UI updates in real time" },
            { icon: Sparkles, label: "Dynamic Questions", desc: "AI asks only what it needs" },
            { icon: Shield, label: "Server-Side Flow", desc: "Next.js routes + server logic" },
          ].map((feature) => (
            <div key={feature.label} className="text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <feature.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-foreground">{feature.label}</p>
              <p className="text-xs text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
