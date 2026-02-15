export interface FormField {
  id: string
  label: string
  type: "text" | "email" | "phone" | "date" | "select" | "textarea" | "checkbox" | "number"
  placeholder?: string
  required?: boolean
  options?: string[]
  helpText?: string
}

export interface FormStep {
  id: string
  title: string
  subtitle: string
  description: string
  icon: string
  contextNote?: string
  fields: FormField[]
}

export interface QAItem {
  id: string
  question: string
  answer: string
  relatedField?: string
}

export interface DetectedFormInfo {
  formType: string
  formCode: string
  purpose: string
  issuer: string
  detectedFields: number
  requiredFields: number
  estimatedTime: string
  keyRequirements: string[]
}

export const DETECTED_FORM: DetectedFormInfo = {
  formType: "Request for Taxpayer Identification Number and Certification",
  formCode: "W-9",
  purpose: "Provide your TIN to the requester so they can file information returns with the IRS reporting payments made to you",
  issuer: "Internal Revenue Service (IRS)",
  detectedFields: 9,
  requiredFields: 6,
  estimatedTime: "2-3 minutes",
  keyRequirements: [
    "Your legal name as shown on your income tax return",
    "Taxpayer Identification Number (SSN or EIN)",
    "Federal tax classification of your entity",
    "Current mailing address",
  ],
}

export const MOCK_FORM_STEPS: FormStep[] = [
  {
    id: "identity",
    title: "Your Legal Name",
    subtitle: "Line 1 of your W-9",
    description:
      "Enter your name exactly as it appears on your federal income tax return. This is how the IRS identifies you and matches your reported income.",
    icon: "user",
    contextNote:
      "If your name has changed since your last tax return (e.g. due to marriage), file Form SS-5 with the SSA first before completing this.",
    fields: [
      {
        id: "legalName",
        label: "Full Legal Name",
        type: "text",
        placeholder: "e.g. Jane M. Doe",
        required: true,
        helpText: "First, middle initial, and last name as shown on your tax return.",
      },
    ],
  },
  {
    id: "business",
    title: "Business Name",
    subtitle: "Line 2 of your W-9",
    description:
      "If you operate under a different business name, trade name, or DBA (doing business as), enter it here. This is the name your clients or employers may know you by.",
    icon: "building",
    contextNote:
      "Leave this blank if your business name is the same as your legal name. Only fill this if the requester knows you under a different entity name.",
    fields: [
      {
        id: "businessName",
        label: "Business / DBA Name",
        type: "text",
        placeholder: "e.g. Doe Consulting LLC",
        helpText: "Optional. Only if different from your legal name above.",
      },
    ],
  },
  {
    id: "classification",
    title: "Tax Classification",
    subtitle: "Line 3 of your W-9",
    description:
      "Select the federal tax classification that matches your entity. This determines how the IRS treats your reported income and which tax rules apply to you.",
    icon: "tag",
    contextNote:
      "Most individuals and single-member LLCs select 'Individual/Sole Proprietor'. If unsure about your classification, consult your tax advisor.",
    fields: [
      {
        id: "taxClassification",
        label: "Federal Tax Classification",
        type: "select",
        required: true,
        options: [
          "Individual / Sole Proprietor",
          "C Corporation",
          "S Corporation",
          "Partnership",
          "Trust / Estate",
          "LLC - C Corporation",
          "LLC - S Corporation",
          "LLC - Partnership",
        ],
        helpText: "Check your articles of incorporation or IRS determination letter if unsure.",
      },
    ],
  },
  {
    id: "address",
    title: "Your Mailing Address",
    subtitle: "Lines 5-6 of your W-9",
    description:
      "Provide the address where you want to receive tax-related correspondence. This will appear on 1099 forms and other IRS communications sent to you.",
    icon: "map-pin",
    contextNote:
      "Use a stable, long-term address. If you move, you'll need to file a new W-9 with the requester.",
    fields: [
      {
        id: "address",
        label: "Street Address",
        type: "text",
        placeholder: "e.g. 742 Evergreen Terrace, Suite 200",
        required: true,
        helpText: "Include apartment, suite, or unit number if applicable.",
      },
      {
        id: "cityStateZip",
        label: "City, State, and ZIP Code",
        type: "text",
        placeholder: "e.g. San Francisco, CA 94102",
        required: true,
        helpText: "City, two-letter state abbreviation, and 5 or 9-digit ZIP.",
      },
    ],
  },
  {
    id: "tin",
    title: "Taxpayer Identification Number",
    subtitle: "Part I of your W-9",
    description:
      "Your TIN is how the IRS tracks your tax obligations. For individuals this is your Social Security Number (SSN). For businesses, it may be your Employer Identification Number (EIN).",
    icon: "shield",
    contextNote:
      "Your TIN is transmitted securely with AES-256 encryption. We never store it in plaintext and it is only used to populate the form.",
    fields: [
      {
        id: "tinType",
        label: "TIN Type",
        type: "select",
        required: true,
        options: ["Social Security Number (SSN)", "Employer Identification Number (EIN)"],
        helpText: "Most individuals use their SSN. Businesses typically use their EIN.",
      },
      {
        id: "tin",
        label: "Your TIN",
        type: "text",
        placeholder: "e.g. 123-45-6789",
        required: true,
        helpText: "Enter your 9-digit number. It will be masked for your security.",
      },
    ],
  },
  {
    id: "certification",
    title: "Certification",
    subtitle: "Part II of your W-9",
    description:
      "Under penalties of perjury, you certify that the information provided is correct and that you are not subject to backup withholding (unless exempt).",
    icon: "pen",
    contextNote:
      "By checking the box below, you are signing this W-9 electronically. This has the same legal effect as a handwritten signature.",
    fields: [
      {
        id: "certify",
        label: "I certify, under penalties of perjury, that the information on this form is correct and I am a U.S. person",
        type: "checkbox",
        required: true,
      },
    ],
  },
]

export const MOCK_QA_ITEMS: QAItem[] = [
  {
    id: "qa1",
    question: "Why do they need my SSN or EIN?",
    answer:
      "The requester needs your TIN to report payments made to you to the IRS. For example, if a company pays you more than $600 as a contractor, they file a 1099-NEC that includes your TIN. Without it, you may be subject to backup withholding at a 24% rate.",
    relatedField: "tin",
  },
  {
    id: "qa2",
    question: "What is backup withholding?",
    answer:
      "Backup withholding means the payer withholds 24% of your payment and sends it to the IRS on your behalf. This happens if you fail to provide a correct TIN, or if the IRS notifies the payer that you underreported income. You can claim this back when you file your tax return.",
  },
  {
    id: "qa3",
    question: "I'm a freelancer. What classification do I use?",
    answer:
      "As a freelancer, you typically select 'Individual / Sole Proprietor' unless you've formed a business entity like an LLC or corporation. If you have a single-member LLC, you can still use this classification unless you've elected to be taxed as a corporation.",
    relatedField: "taxClassification",
  },
  {
    id: "qa4",
    question: "Can I use a P.O. Box for my address?",
    answer:
      "Yes, you can use a P.O. Box on the W-9 if that's where you receive your mail. The IRS allows P.O. Box addresses on this form since it's used for mailing correspondence, not residency verification.",
    relatedField: "address",
  },
  {
    id: "qa5",
    question: "How is my data protected?",
    answer:
      "All submitted information is encrypted using AES-256 encryption at rest and TLS 1.3 in transit. Your TIN is never stored in plaintext. We comply with SOC 2 Type II standards and your data is only used to populate the PDF form.",
  },
  {
    id: "qa6",
    question: "What happens after I submit?",
    answer:
      "After you review and confirm your entries, we generate a filled PDF W-9 form that you can download. The PDF maps your responses directly onto the official IRS form layout. You can then send it to the requester via email or upload it to their portal.",
  },
]

export const PARSING_STEPS = [
  { label: "Reading document structure", duration: 1400 },
  { label: "Understanding form context and requirements", duration: 1800 },
  { label: "Identifying your action items", duration: 1200 },
]
