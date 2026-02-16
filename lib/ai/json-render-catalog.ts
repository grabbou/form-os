import { defineCatalog } from "@json-render/core"
import { schema } from "@json-render/react/schema"
import { z } from "zod"

export const interviewRenderCatalog = defineCatalog(schema, {
  components: {
    InterviewLayout: {
      props: z.object({
        sectionId: z.string(),
        title: z.string(),
        description: z.string(),
        status: z.enum(["needs_more_info", "ready_to_fill_pdf"]),
      }),
      description:
        "Container for an interview step. Children should include AssistantMessage and zero or more field elements. If InterviewFooter is included as a child, it is rendered outside the card box.",
    },
    AssistantMessage: {
      props: z.object({
        text: z.string(),
      }),
      description: "Short assistant guidance message for the current step.",
    },
    InterviewFooter: {
      props: z.object({}),
      description:
        "Footer container for interview actions. Put ContinueButton or ExportPdfButton here. This footer renders outside the InterviewLayout card.",
    },
    ReadyNotice: {
      props: z.object({
        text: z.string(),
      }),
      description: "Shown when the assistant has enough data to fill the PDF.",
    },
    ContinueButton: {
      props: z.object({
        label: z.string().default("Continue"),
      }),
      description:
        "Button for requesting the next interview step. Bind on.press to action requestNextStep with params.formData as {$state:'/answers'} and params.assistantMessage as {$state:'/assistantMessage'}.",
    },
    ExportPdfButton: {
      props: z.object({
        label: z.string().default("Export PDF"),
      }),
      description:
        "Button for exporting the filled PDF. Bind on.press to action exportFilledPdf.",
    },
    HintText: {
      props: z.object({
        text: z.string(),
      }),
      description: "Small hint or transitional text.",
    },
    TextField: {
      props: z.object({
        id: z.string(),
        label: z.string(),
        inputType: z.enum(["text", "email", "phone"]).default("text"),
        required: z.boolean().default(false),
        placeholder: z.string().nullable().optional(),
        helpText: z.string().nullable().optional(),
        value: z.string().nullable(),
      }),
      description:
        'Single-line input field. Use { "$bindState": "/answers/<id>" } for two-way binding in props.value.',
      example: {
        id: "full_name",
        label: "Full name",
        inputType: "text",
        required: true,
        placeholder: "Enter your full name",
        helpText: "As shown on your ID document",
        value: { $bindState: "/answers/full_name" },
      },
    },
    TextareaField: {
      props: z.object({
        id: z.string(),
        label: z.string(),
        required: z.boolean().default(false),
        placeholder: z.string().nullable().optional(),
        helpText: z.string().nullable().optional(),
        value: z.string().nullable(),
      }),
      description:
        'Multi-line text field. Use { "$bindState": "/answers/<id>" } for two-way binding in props.value.',
      example: {
        id: "notes",
        label: "Additional notes",
        required: false,
        placeholder: "Add any helpful details",
        helpText: "Optional",
        value: { $bindState: "/answers/notes" },
      },
    },
    SelectField: {
      props: z.object({
        id: z.string(),
        label: z.string(),
        required: z.boolean().default(false),
        placeholder: z.string().nullable().optional(),
        helpText: z.string().nullable().optional(),
        options: z.array(z.string()),
        value: z.string().nullable(),
      }),
      description:
        'Dropdown/select field. Always provide options. Use { "$bindState": "/answers/<id>" } in props.value.',
      example: {
        id: "taxpayer_type",
        label: "Taxpayer type",
        required: true,
        options: ["Individual", "Company"],
        value: { $bindState: "/answers/taxpayer_type" },
      },
    },
    CheckboxField: {
      props: z.object({
        id: z.string(),
        label: z.string(),
        required: z.boolean().default(false),
        helpText: z.string().nullable().optional(),
        value: z.boolean().nullable(),
      }),
      description:
        'Boolean checkbox field. Use { "$bindState": "/answers/<id>" } in props.value.',
      example: {
        id: "consent",
        label: "I confirm the information is correct",
        required: true,
        helpText: "Required to proceed",
        value: { $bindState: "/answers/consent" },
      },
    },
  },
  actions: {
    requestNextStep: {
      params: z
        .object({
          steps: z.array(z.unknown()).optional(),
          formData: z.record(z.string(), z.unknown()).optional(),
          assistantMessage: z.union([z.string(), z.record(z.string(), z.unknown())]).optional(),
        })
        .optional(),
      description:
        "Request the next interview step. Pass params.steps with {$state:'/steps'}, params.formData with {$state:'/answers'}, and params.assistantMessage with {$state:'/assistantMessage'}. You can pass an empty steps array to reset or slice history.",
    },
    exportFilledPdf: {
      description: "Export and download the filled PDF now.",
    },
  },
})

export const summaryRenderCatalog = defineCatalog(schema, {
  components: {
    SummaryLayout: {
      props: z.object({
        heading: z.string(),
      }),
      description: "Container for the final summary view.",
    },
    SummaryOverview: {
      props: z.object({
        text: z.string(),
      }),
      description: "High-level intent overview text.",
    },
    SummarySectionCard: {
      props: z.object({
        title: z.string(),
        summary: z.string(),
        bullets: z.array(z.string()).default([]),
        fields: z
          .array(
            z.object({
              key: z.string(),
              label: z.string(),
              value: z.string(),
            }),
          )
          .default([]),
      }),
      description: "Summary section with bullet points and key/value fields.",
    },
    Checklist: {
      props: z.object({
        title: z.string(),
        items: z.array(z.string()).default([]),
      }),
      description: "Final action checklist.",
    },
  },
  actions: {},
})

export function buildInterviewCatalogPrompt(): string {
  return interviewRenderCatalog.prompt({
    mode: "generate",
    customRules: [
      "Always use InterviewLayout as root and include AssistantMessage in root children.",
      "When status is needs_more_info, include InterviewFooter with ContinueButton and bind ContinueButton on.press to requestNextStep using params.steps={$state:'/steps'}, params.formData={$state:'/answers'}, and params.assistantMessage={$state:'/assistantMessage'}.",
      "When status is ready_to_fill_pdf, include ReadyNotice and ExportPdfButton with on.press bound to exportFilledPdf.",
      "Always place action buttons inside InterviewFooter.",
      "For all input components, binding must be inside props.value (for example {\"$bindState\":\"/answers/full_name\"}); never emit a top-level value field on the element.",
      "Field labels/placeholders/helpText must be user-friendly and must not expose raw PDF field identifiers or technical tags.",
      "Section titles can include official form section names when it helps orientation.",
    ],
  })
}

export function buildSummaryCatalogPrompt(): string {
  return summaryRenderCatalog.prompt({
    mode: "generate",
    customRules: [
      "Always include SummaryOverview and at least one SummarySectionCard in root children."
    ],
  })
}
