import { z } from "zod"

export const parsedFormSchema = z.object({
  fileName: z.string(),
  fileType: z.string().default("application/pdf"),
  fileSize: z.number().int().nonnegative().default(0),
  formContext: z.string(),
})

export const intentOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string(),
})

export const intentOptionsSchema = z.object({
  documentContext: z.string(),
  assistantMessage: z.string(),
  options: z.array(intentOptionSchema).min(1).describe('Up to 3 intent options'),
})

export const intentSessionResponseSchema = intentOptionsSchema.extend({
  sessionId: z.string(),
  parsedForm: parsedFormSchema,
})

export const confirmationDetailsSchema = z.object({
  formCode: z.string(),
  issuer: z.string(),
  formType: z.string(),
  purpose: z.string(),
  estimatedTime: z.string(),
  keyRequirements: z.array(z.string()).default([]),
  assistantMessage: z.string(),
})

export const questionTypeSchema = z.enum([
  "text",
  "email",
  "phone",
  "select",
  "textarea",
  "checkbox",
])

export const interviewQuestionSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: questionTypeSchema,
  required: z.boolean().default(false),
  placeholder: z.string().optional(),
  helpText: z.string().optional(),
  options: z.array(z.string()).optional(),
})

export const interviewSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  questions: z.array(interviewQuestionSchema),
})

export const interviewStepSchema = z.object({
  status: z.enum(["needs_more_info", "ready_to_fill_pdf"]),
  assistantMessage: z.string(),
  flowRationale: z.string().optional(),
  section: interviewSectionSchema.optional(),
})

export const askedSectionSchema = z.object({
  sectionId: z.string(),
  sectionTitle: z.string(),
})

export const interviewFormStepSchema = z.object({
  formData: z.record(z.string(), z.string()).default({}),
  assistantMessage: z.string().default(""),
})

export const interviewContextSchema = z.object({
  formContext: z.string(),
  intent: z.string(),
  answers: z.record(z.string(), z.string()).default({}),
  askedSections: z.array(askedSectionSchema).default([]),
})

export const summaryFieldSchema = z.object({
  key: z.string(),
  label: z.string(),
  value: z.string(),
})

export const summarySectionSchema = z.object({
  title: z.string(),
  summary: z.string(),
  bullets: z.array(z.string()).default([]),
  fields: z.array(summaryFieldSchema).default([]),
})

export const summaryStreamSchema = z.object({
  heading: z.string(),
  intentOverview: z.string(),
  sections: z.array(summarySectionSchema).default([]),
  finalChecklist: z.array(z.string()).default([]),
})

export const summaryContextSchema = z.object({
  formContext: z.string(),
  intent: z.string(),
  answers: z.record(z.string(), z.string()).default({}),
  assistantMessage: z.string().default(""),
})

export const fillReadinessSchema = z.object({
  ready: z.boolean(),
  rationale: z.string(),
  missingItems: z.array(z.string()).default([]),
})

export const sessionStageSchema = z.enum([
  "intent",
  "confirmation",
  "form",
  "summary",
])

export const clientSessionSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  stage: sessionStageSchema,
  parsedForm: parsedFormSchema,
  file: z.object({
    name: z.string(),
    type: z.string(),
    size: z.number(),
  }),
  intentOptions: z.array(intentOptionSchema),
  intentAssistantMessage: z.string(),
  selectedIntent: z.string(),
  confirmationDetails: confirmationDetailsSchema.nullable(),
  interview: z.array(interviewFormStepSchema).default([]),
})

export type ParsedForm = z.infer<typeof parsedFormSchema>
export type IntentOption = z.infer<typeof intentOptionSchema>
export type IntentOptionsResponse = z.infer<typeof intentOptionsSchema>
export type IntentSessionResponse = z.infer<typeof intentSessionResponseSchema>
export type ConfirmationDetails = z.infer<typeof confirmationDetailsSchema>
export type AskedSection = z.infer<typeof askedSectionSchema>
export type InterviewFormStep = z.infer<typeof interviewFormStepSchema>
export type InterviewQuestion = z.infer<typeof interviewQuestionSchema>
export type InterviewStep = z.infer<typeof interviewStepSchema>
export type InterviewContext = z.infer<typeof interviewContextSchema>
export type SummaryStream = z.infer<typeof summaryStreamSchema>
export type SummaryContext = z.infer<typeof summaryContextSchema>
export type FillReadiness = z.infer<typeof fillReadinessSchema>
export type SessionStage = z.infer<typeof sessionStageSchema>
export type ClientSession = z.infer<typeof clientSessionSchema>
