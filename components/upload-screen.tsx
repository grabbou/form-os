"use client"

import { useCallback, useState } from "react"
import { Upload, FileText, Sparkles, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

interface UploadScreenProps {
  onUpload: (fileName: string) => void
}

export function UploadScreen({ onUpload }: UploadScreenProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) onUpload(file.name)
    },
    [onUpload]
  )

  const handleFileSelect = useCallback(() => {
    onUpload("W-9_Tax_Form_2026.pdf")
  }, [onUpload])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="mx-auto w-full max-w-2xl animate-fade-in">
        {/* Logo */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-primary/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Form Processing</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Upload your form,</span>
            <br />
            <span className="text-primary">we handle the rest.</span>
          </h1>
          <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground">
            Drop any PDF form and get an intelligent, step-by-step fill experience with contextual help at every field.
          </p>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleFileSelect}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleFileSelect() }}
          aria-label="Upload a PDF document"
          className={`group relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
            isDragging
              ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
              : "border-border bg-card hover:border-primary/50 hover:bg-primary/[0.02] hover:shadow-md"
          }`}
        >
          <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
            isDragging ? "bg-primary text-primary-foreground scale-110" : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
          }`}>
            <Upload className="h-7 w-7" />
          </div>
          <p className="mb-2 text-lg font-semibold text-foreground">
            {isDragging ? "Release to upload" : "Drag & drop your PDF here"}
          </p>
          <p className="mb-5 text-sm text-muted-foreground">
            or click to browse files
          </p>
          <Button variant="outline" size="sm" className="pointer-events-none">
            <FileText className="mr-2 h-4 w-4" />
            Select PDF
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            Supports PDF, DOCX, and image-based forms up to 25 MB
          </p>
        </div>

        {/* Demo button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => onUpload("W-9_Tax_Form_2026.pdf")}
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Try with a sample form instead
          </button>
        </div>

        {/* Features row */}
        <div className="mt-12 grid grid-cols-3 gap-6">
          {[
            { icon: Zap, label: "Instant Parsing", desc: "Fields detected in seconds" },
            { icon: Sparkles, label: "Smart Fill", desc: "AI-guided completion" },
            { icon: Shield, label: "Bank-grade Security", desc: "AES-256 encrypted" },
          ].map((feat) => (
            <div key={feat.label} className="text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <feat.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-foreground">{feat.label}</p>
              <p className="text-xs text-muted-foreground">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
