"use client"

import { useState } from "react"
import { MessageCircle, ChevronDown, Send, Bot, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const QA_ITEMS = [
  {
    id: "qa-1",
    question: "What is this form used for?",
    answer:
      "It is used to collect official details required by the requester and complete the PDF accurately based on your intent.",
  },
  {
    id: "qa-2",
    question: "Is my information secure?",
    answer:
      "Your information is handled only for this flow and used to generate the completed document output.",
  },
  {
    id: "qa-3",
    question: "Can I revise answers later?",
    answer:
      "Yes. You can go back, adjust answers, and regenerate before exporting the final PDF.",
  },
]

interface QAPanelProps {
  isOpen: boolean
  onToggle: () => void
}

export function QAPanel({ isOpen, onToggle }: QAPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [customQuestion, setCustomQuestion] = useState("")
  const [customAnswer, setCustomAnswer] = useState<string | null>(null)
  const [isThinking, setIsThinking] = useState(false)

  const handleAsk = () => {
    if (!customQuestion.trim()) return
    setIsThinking(true)
    setCustomAnswer(null)
    setTimeout(() => {
      setCustomAnswer(
        "Based on the form requirements and applicable regulations, " +
        "the information you're asking about is standard for this type of application. " +
        "All data you provide is encrypted and handled in compliance with federal privacy laws. " +
        "If you need specific guidance for your situation, we recommend consulting with a qualified advisor."
      )
      setIsThinking(false)
    }, 1500)
  }

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95"
        aria-label="Open Q&A assistant"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex w-[380px] max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-primary px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-foreground/20">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold text-primary-foreground">Form Assistant</p>
            <p className="text-xs text-primary-foreground/70">Ask anything about this form</p>
          </div>
        </div>
        <button onClick={onToggle} className="rounded-lg p-1.5 text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground" aria-label="Close Q&A panel">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Common Questions</p>
        <div className="space-y-2">
          {QA_ITEMS.map((item) => (
            <div key={item.id} className="rounded-xl border border-border bg-background overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                className="flex w-full items-center justify-between px-4 py-3 text-left"
              >
                <span className="pr-4 text-sm font-medium text-foreground">{item.question}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${expandedId === item.id ? "rotate-180" : ""}`} />
              </button>
              {expandedId === item.id && (
                <div className="animate-fade-in border-t border-border bg-secondary/50 px-4 py-3">
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Custom answer */}
        {(customAnswer || isThinking) && (
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4 animate-fade-in">
            <div className="mb-2 flex items-center gap-2">
              <Bot className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-primary">AI Response</span>
            </div>
            {isThinking ? (
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/50" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/50" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/50" style={{ animationDelay: "300ms" }} />
                </div>
                <span className="text-xs text-muted-foreground">Thinking...</span>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-foreground">{customAnswer}</p>
            )}
          </div>
        )}
      </div>

      {/* Ask input */}
      <div className="border-t border-border bg-background p-4">
        <form
          onSubmit={(e) => { e.preventDefault(); handleAsk() }}
          className="flex items-center gap-2"
        >
          <Input
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            placeholder="Ask a question..."
            className="h-10 flex-1 rounded-xl bg-card text-sm"
          />
          <Button type="submit" size="icon" className="h-10 w-10 shrink-0 rounded-xl" disabled={isThinking}>
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  )
}
