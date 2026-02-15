// ── Types ─────────────────────────────────────────────────────────────

export interface FormField {
  id: string
  type: "text" | "email" | "phone" | "select" | "textarea" | "checkbox"
  label: string
  required?: boolean
  helpText?: string
  placeholder?: string
  options?: string[]
}

export interface FormStep {
  id: string
  icon: string
  subtitle: string
  title: string
  description: string
  contextNote?: string
  whyWeAsk?: string
  fields: FormField[]
}

export interface ParsingStep {
  label: string
  detail: string
  duration: number
}

export interface DetectedForm {
  formCode: string
  issuer: string
  formType: string
  purpose: string
  detectedFields: number
  requiredFields: number
  estimatedTime: string
  keyRequirements: string[]
}

export interface QAItem {
  id: string
  question: string
  answer: string
}

// ── Parsing Steps (3 focused stages) ─────────────────────────────────

export const PARSING_STEPS: ParsingStep[] = [
  {
    label: "Reading document structure",
    detail: "Extracting layout, fields, and labels from the PDF",
    duration: 1200,
  },
  {
    label: "Understanding context & purpose",
    detail: "Identifying form type, issuing authority, and requirements",
    duration: 1400,
  },
  {
    label: "Building your personalized flow",
    detail: "Tailoring each step with plain-language guidance",
    duration: 1100,
  },
]

// ── Detected Form ────────────────────────────────────────────────────

export const DETECTED_FORM: DetectedForm = {
  formCode: "W-9",
  issuer: "Internal Revenue Service (IRS)",
  formType: "Request for Taxpayer Identification Number and Certification",
  purpose:
    "This form is used by U.S. persons to provide their correct TIN to a requester — typically an employer, bank, or client — who is required to file an information return with the IRS.",
  detectedFields: 7,
  requiredFields: 5,
  estimatedTime: "3 min",
  keyRequirements: [
    "Your legal name as shown on your income tax return",
    "Your Social Security Number (SSN) or Employer Identification Number (EIN)",
    "Your current mailing address",
  ],
}

// ── Form Steps ───────────────────────────────────────────────────────

export const MOCK_FORM_STEPS: FormStep[] = [
  {
    id: "identity",
    icon: "user",
    subtitle: "Step 1 · Identity",
    title: "Who is this form for?",
    description:
      "Enter your full legal name exactly as it appears on your federal tax return. If you operate under a business name, you can add it below.",
    contextNote:
      "The IRS matches this name against your tax return. A mismatch may cause backup withholding at 24%.",
    whyWeAsk:
      "The requester (your employer or client) needs your legal name so the payments they report to the IRS are correctly attributed to your tax account.",
    fields: [
      {
        id: "legalName",
        type: "text",
        label: "Legal name",
        required: true,
        placeholder: "e.g. Jane M. Doe",
        helpText:
          "Use the exact name from your most recent federal tax return, including middle initial if applicable.",
      },
      {
        id: "businessName",
        type: "text",
        label: "Business name (if different)",
        placeholder: "e.g. Doe Consulting LLC",
        helpText:
          "Only fill this in if you operate under a DBA, trade name, or disregarded entity name that differs from your legal name above.",
      },
    ],
  },
  {
    id: "classification",
    icon: "tag",
    subtitle: "Step 2 · Tax Classification",
    title: "How are you classified for taxes?",
    description:
      "Select the federal tax classification that applies to you or your entity. Most freelancers and independent contractors choose the first option.",
    contextNote:
      "Choosing the wrong classification does not change your tax liability, but it may cause the requester to reject this form.",
    whyWeAsk:
      "Different entity types have different tax reporting requirements. The requester uses this to determine which IRS information return to file (e.g. 1099-NEC vs. 1099-MISC).",
    fields: [
      {
        id: "taxClassification",
        type: "select",
        label: "Federal tax classification",
        required: true,
        helpText:
          "If you are unsure, 'Individual / Sole Proprietor' is the most common selection for freelancers.",
        options: [
          "Individual / Sole Proprietor",
          "C Corporation",
          "S Corporation",
          "Partnership",
          "Trust / Estate",
          "LLC — C Corporation",
          "LLC — S Corporation",
          "LLC — Partnership",
        ],
      },
    ],
  },
  {
    id: "address",
    icon: "map-pin",
    subtitle: "Step 3 · Mailing Address",
    title: "Where should official mail go?",
    description:
      "Provide the address where you would receive tax-related correspondence from the IRS or the requester.",
    whyWeAsk:
      "The requester may use this address to mail copies of information returns (e.g. 1099 forms) to you at the end of the tax year.",
    fields: [
      {
        id: "address",
        type: "text",
        label: "Street address",
        required: true,
        placeholder: "e.g. 742 Evergreen Terrace, Suite 200",
        helpText:
          "Include apartment, suite, or unit number. P.O. boxes are acceptable.",
      },
      {
        id: "cityStateZip",
        type: "text",
        label: "City, state, and ZIP code",
        required: true,
        placeholder: "e.g. San Francisco, CA 94102",
      },
    ],
  },
  {
    id: "tin",
    icon: "shield",
    subtitle: "Step 4 · Tax Identification",
    title: "Your taxpayer identification number",
    description:
      "Enter your SSN or EIN. This is the single most important field on the form — it links your identity to your tax account.",
    contextNote:
      "Your TIN is transmitted securely and never stored in plain text. We use AES-256 encryption at rest.",
    whyWeAsk:
      "The IRS requires the requester to obtain your TIN to report payments they make to you. Without it, the requester must withhold 24% of all payments as backup withholding.",
    fields: [
      {
        id: "tinType",
        type: "select",
        label: "TIN type",
        required: true,
        helpText:
          "Individuals typically use their SSN. Businesses use an EIN issued by the IRS.",
        options: [
          "Social Security Number (SSN)",
          "Employer Identification Number (EIN)",
        ],
      },
      {
        id: "tin",
        type: "text",
        label: "TIN",
        required: true,
        placeholder: "e.g. 123-45-6789",
        helpText:
          "Enter all 9 digits. For SSN use format XXX-XX-XXXX. For EIN use XX-XXXXXXX.",
      },
    ],
  },
  {
    id: "certification",
    icon: "pen",
    subtitle: "Step 5 · Certification",
    title: "Certify and sign",
    description:
      "By checking the box below, you are certifying under penalty of perjury that the information on this form is correct.",
    contextNote:
      "This is a legal certification. Make sure all previous steps are accurate before proceeding.",
    whyWeAsk:
      "The IRS requires a signed certification that you are not subject to backup withholding and that the TIN you provided is correct. An electronic signature is legally equivalent to a handwritten one here.",
    fields: [
      {
        id: "certify",
        type: "checkbox",
        label:
          "I certify, under penalties of perjury, that the number shown on this form is my correct taxpayer identification number, and I am not subject to backup withholding.",
        required: true,
      },
    ],
  },
]

// ── Q&A Items ────────────────────────────────────────────────────────

export const MOCK_QA_ITEMS: QAItem[] = [
  {
    id: "qa-1",
    question: "What is a W-9 used for?",
    answer:
      "A W-9 is used by employers, banks, and clients to request your taxpayer identification number (TIN). They use it to file information returns with the IRS, such as 1099 forms, reporting payments made to you during the year.",
  },
  {
    id: "qa-2",
    question: "Is my SSN safe on this form?",
    answer:
      "Your data is encrypted end-to-end with AES-256 and never stored on our servers after PDF generation. The completed PDF is generated client-side and only you receive the file.",
  },
  {
    id: "qa-3",
    question: "What happens if I choose the wrong tax classification?",
    answer:
      "Selecting the wrong classification won't change your tax liability, but the requester may reject the form and ask you to resubmit. If unsure, 'Individual / Sole Proprietor' is the most common choice for freelancers and contractors.",
  },
  {
    id: "qa-4",
    question: "Do I need to provide a business name?",
    answer:
      "Only if you operate under a name different from your legal name — for example, a DBA (doing business as) or a disregarded entity name. If your legal name is the same as your business name, leave it blank.",
  },
  {
    id: "qa-5",
    question: "What is backup withholding?",
    answer:
      "Backup withholding is a 24% tax that the payer must withhold from your payments if you fail to provide a correct TIN or if the IRS notifies the payer that you provided an incorrect TIN.",
  },
]
