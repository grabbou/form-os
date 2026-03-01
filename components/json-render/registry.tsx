"use client"

import { Children, isValidElement, useEffect, useRef } from "react"
import type { ComponentRegistry, ComponentRenderProps } from "@json-render/react"
import { useBoundProp, useStateStore } from "@json-render/react"
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useInterviewNav } from "@/components/json-render/interview-nav-context"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type TextFieldProps = {
  id: string
  label: string
  inputType?: "text" | "email" | "phone"
  required?: boolean
  placeholder?: string | null
  helpText?: string | null
  value?: unknown
  defaultValue?: string | null
}

type TextareaFieldProps = {
  id: string
  label: string
  required?: boolean
  placeholder?: string | null
  helpText?: string | null
  value?: unknown
  defaultValue?: string | null
}

type SelectFieldProps = {
  id: string
  label: string
  required?: boolean
  placeholder?: string | null
  helpText?: string | null
  options?: string[]
  value?: unknown
  defaultValue?: string | null
}

type CheckboxFieldProps = {
  id: string
  label: string
  required?: boolean
  helpText?: string | null
  value?: unknown
  defaultValue?: boolean | string | null
}

type SummaryField = {
  key: string
  label: string
  value: string
}

type SummarySectionCardProps = {
  title: string
  summary: string
  bullets: string[]
  fields: SummaryField[]
}

function InterviewLayout({
  element,
  children,
}: ComponentRenderProps<{
  sectionId: string
  title: string
  description: string
  status: "needs_more_info" | "ready_to_fill_pdf"
}>) {
  const isFooterNode = (node: unknown): boolean => {
    if (!isValidElement(node) || !node.props || typeof node.props !== "object") {
      return false
    }

    return (
      (node.props as Record<string, unknown>)["data-interview-footer"] === "true"
    )
  }

  const childNodes = Children.toArray(children)
  const footerNodes = childNodes.filter((node) => isFooterNode(node))
  const bodyNodes = childNodes.filter((node) => !isFooterNode(node))

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {element.props.status === "ready_to_fill_pdf" ? "Ready" : "Current section"}
          </span>
        </div>

        <h2 className="text-xl font-semibold text-foreground">{element.props.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{element.props.description}</p>

        <div className="mt-6 space-y-4">{bodyNodes}</div>
      </div>

      {footerNodes.length > 0 ? <div>{footerNodes}</div> : null}
    </section>
  )
}

function AssistantMessage({
  element,
}: ComponentRenderProps<{ text: string }>) {
  const { get, set } = useStateStore()

  useEffect(() => {
    if (get("/assistantMessage") === element.props.text) return
    set("/assistantMessage", element.props.text)
  }, [element.props.text, get, set])

  return (
    <div className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
      <p className="text-sm text-foreground">{element.props.text}</p>
    </div>
  )
}

function InterviewFooter({
  children,
}: ComponentRenderProps<Record<string, never>>) {
  const { canGoBack, isStreaming, onGoBack } = useInterviewNav()

  return (
    <footer
      data-interview-footer="true"
      className="flex items-center justify-between gap-2"
    >
      <Button
        type="button"
        variant="outline"
        onClick={onGoBack}
        disabled={!canGoBack || isStreaming}
        className={!canGoBack ? "invisible" : ""}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>
      <div className="flex items-center gap-2">{children}</div>
    </footer>
  )
}

function ReadyNotice({
  element,
}: ComponentRenderProps<{ text: string }>) {
  return (
    <div className="rounded-xl border border-success/30 bg-success/10 px-4 py-3">
      <div className="flex items-center gap-2 text-success">
        <CheckCircle2 className="h-4 w-4" />
        <p className="text-sm font-medium">{element.props.text}</p>
      </div>
    </div>
  )
}

function ExportPdfButton({
  element,
  emit,
}: ComponentRenderProps<{ label: string }>) {
  return (
    <div className="pt-1">
      <Button type="button" onClick={() => emit("press")}>
        {element.props.label}
      </Button>
    </div>
  )
}

function ContinueButton({
  element,
  emit,
}: ComponentRenderProps<{ label: string }>) {
  return (
    <Button type="button" onClick={() => emit("press")}>
      {element.props.label}
    </Button>
  )
}

function HintText({
  element,
}: ComponentRenderProps<{ text: string }>) {
  return <p className="text-sm text-muted-foreground">{element.props.text}</p>
}

function TextField({
  element,
  bindings,
}: ComponentRenderProps<TextFieldProps>) {
  const [boundValue, setBoundValue] = useBoundProp<unknown>(
    element.props.value,
    bindings?.value,
  )
  const hasAppliedDefaultRef = useRef(false)

  useEffect(() => {
    if (hasAppliedDefaultRef.current) return
    hasAppliedDefaultRef.current = true
    if (element.props.defaultValue == null) return
    if (boundValue !== undefined && boundValue !== null) return
    setBoundValue(element.props.defaultValue)
  }, [boundValue, element.props.defaultValue, setBoundValue])

  const valueString =
    typeof boundValue === "string" ? boundValue : boundValue == null ? "" : String(boundValue)

  const onValueChange = (value: string) => setBoundValue(value)

  return (
    <div className="space-y-2">
      <Label htmlFor={element.props.id} className="text-sm font-medium text-foreground">
        {element.props.label}
        {element.props.required ? <span className="ml-1 text-destructive">*</span> : null}
      </Label>

      <Input
        id={element.props.id}
        name={element.props.id}
        required={element.props.required}
        type={element.props.inputType === "phone" ? "tel" : (element.props.inputType ?? "text")}
        value={valueString}
        placeholder={element.props.placeholder ?? ""}
        onChange={(event) => onValueChange(event.target.value)}
        className="h-11 bg-background"
      />

      {element.props.helpText ? (
        <p className="text-xs text-muted-foreground">{element.props.helpText}</p>
      ) : null}
    </div>
  )
}

function TextareaField({
  element,
  bindings,
}: ComponentRenderProps<TextareaFieldProps>) {
  const [boundValue, setBoundValue] = useBoundProp<unknown>(
    element.props.value,
    bindings?.value,
  )
  const hasAppliedDefaultRef = useRef(false)

  useEffect(() => {
    if (hasAppliedDefaultRef.current) return
    hasAppliedDefaultRef.current = true
    if (element.props.defaultValue == null) return
    if (boundValue !== undefined && boundValue !== null) return
    setBoundValue(element.props.defaultValue)
  }, [boundValue, element.props.defaultValue, setBoundValue])

  const valueString =
    typeof boundValue === "string" ? boundValue : boundValue == null ? "" : String(boundValue)

  return (
    <div className="space-y-2">
      <Label htmlFor={element.props.id} className="text-sm font-medium text-foreground">
        {element.props.label}
        {element.props.required ? <span className="ml-1 text-destructive">*</span> : null}
      </Label>

      <Textarea
        id={element.props.id}
        name={element.props.id}
        required={element.props.required}
        value={valueString}
        placeholder={element.props.placeholder ?? ""}
        onChange={(event) => setBoundValue(event.target.value)}
        className="min-h-24 bg-background"
      />

      {element.props.helpText ? (
        <p className="text-xs text-muted-foreground">{element.props.helpText}</p>
      ) : null}
    </div>
  )
}

function SelectField({
  element,
  bindings,
}: ComponentRenderProps<SelectFieldProps>) {
  const [boundValue, setBoundValue] = useBoundProp<unknown>(
    element.props.value,
    bindings?.value,
  )
  const hasAppliedDefaultRef = useRef(false)

  useEffect(() => {
    if (hasAppliedDefaultRef.current) return
    hasAppliedDefaultRef.current = true
    const defaultValue = element.props.defaultValue
    if (!defaultValue) return
    if (!(element.props.options ?? []).includes(defaultValue)) return
    if (boundValue !== undefined && boundValue !== null && boundValue !== "") return
    setBoundValue(defaultValue)
  }, [boundValue, element.props.defaultValue, element.props.options, setBoundValue])

  const valueString =
    typeof boundValue === "string" ? boundValue : boundValue == null ? "" : String(boundValue)

  return (
    <div className="space-y-2">
      <Label htmlFor={element.props.id} className="text-sm font-medium text-foreground">
        {element.props.label}
        {element.props.required ? <span className="ml-1 text-destructive">*</span> : null}
      </Label>

      <Select
        name={element.props.id}
        required={element.props.required}
        value={valueString}
        onValueChange={(next) => setBoundValue(next)}
      >
        <SelectTrigger id={element.props.id} className="h-11 bg-background">
          <SelectValue placeholder={element.props.placeholder ?? "Select one"} />
        </SelectTrigger>
        <SelectContent>
          {(element.props.options ?? []).map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {element.props.helpText ? (
        <p className="text-xs text-muted-foreground">{element.props.helpText}</p>
      ) : null}
    </div>
  )
}

function CheckboxField({
  element,
  bindings,
}: ComponentRenderProps<CheckboxFieldProps>) {
  const [boundValue, setBoundValue] = useBoundProp<unknown>(
    element.props.value,
    bindings?.value,
  )
  const hasAppliedDefaultRef = useRef(false)

  useEffect(() => {
    if (hasAppliedDefaultRef.current) return
    hasAppliedDefaultRef.current = true
    if (element.props.defaultValue == null) return
    if (boundValue !== undefined && boundValue !== null) return
    setBoundValue(element.props.defaultValue === true || element.props.defaultValue === "true")
  }, [boundValue, element.props.defaultValue, setBoundValue])

  const checked = boundValue === true || boundValue === "true"

  return (
    <div className="space-y-2">
      <Label htmlFor={element.props.id} className="text-sm font-medium text-foreground">
        {element.props.label}
        {element.props.required ? <span className="ml-1 text-destructive">*</span> : null}
      </Label>

      <label
        htmlFor={element.props.id}
        className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-3 py-2"
      >
        <Checkbox
          id={element.props.id}
          name={element.props.id}
          required={element.props.required}
          checked={checked}
          onCheckedChange={(next) => setBoundValue(next === true)}
        />
        <span className="text-sm text-foreground">{element.props.helpText ?? "Confirm"}</span>
      </label>
    </div>
  )
}

function SummaryLayout({
  element,
  children,
}: ComponentRenderProps<{ heading: string }>) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground">{element.props.heading}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

function SummaryOverview({
  element,
}: ComponentRenderProps<{ text: string }>) {
  return (
    <div className="rounded-lg border border-border bg-background px-4 py-3">
      <p className="text-sm text-muted-foreground">{element.props.text}</p>
    </div>
  )
}

function SummarySectionCard({
  element,
}: ComponentRenderProps<SummarySectionCardProps>) {
  return (
    <article className="rounded-xl border border-border bg-background p-4">
      <h3 className="text-sm font-semibold text-foreground">{element.props.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{element.props.summary}</p>

      {element.props.bullets.length > 0 ? (
        <ul className="mt-3 space-y-1">
          {element.props.bullets.map((bullet) => (
            <li key={bullet} className="text-sm text-foreground">
              • {bullet}
            </li>
          ))}
        </ul>
      ) : null}

      {element.props.fields.length > 0 ? (
        <dl className="mt-3 space-y-2 rounded-lg border border-border bg-card p-3">
          {element.props.fields.map((field) => (
            <div key={field.key} className="flex items-start justify-between gap-4">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{field.label}</dt>
              <dd className="text-sm text-foreground">{field.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </article>
  )
}

function Checklist({
  element,
}: ComponentRenderProps<{ title: string; items: string[] }>) {
  return (
    <article className="rounded-xl border border-success/30 bg-success/10 p-4">
      <h3 className="text-sm font-semibold text-success">{element.props.title}</h3>
      <ul className="mt-2 space-y-1">
        {element.props.items.map((item) => (
          <li key={item} className="text-sm text-foreground">
            • {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export const jsonRenderRegistry: ComponentRegistry = {
  InterviewLayout,
  AssistantMessage,
  InterviewFooter,
  ReadyNotice,
  ContinueButton,
  ExportPdfButton,
  HintText,
  TextField,
  TextareaField,
  SelectField,
  CheckboxField,
  SummaryLayout,
  SummaryOverview,
  SummarySectionCard,
  Checklist,
}
