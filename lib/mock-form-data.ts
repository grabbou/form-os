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
  whyWeAsk?: string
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

export interface ParsingStep {
  label: string
  detail?: string
  duration: number
}

export const DETECTED_FORM: DetectedFormInfo = {
  formType: "Request for Taxpayer Identification Number and Certification",
  formCode: "W-9",
  purpose:
    "Provide your TIN to the requester so they can file information returns with the IRS reporting payments made to you.",
  issuer: "Internal Revenue Service (IRS)",
  detectedFields: 9,
  requiredFields: 6,
  estimatedTime: "~2 min",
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
      "Enter your name exactly as it appears on your federal income tax return. This is how the IRS identifies you.",
    icon: "user",
    whyWeAsk:
      "The IRS cross-references this name with your tax return. A mismatch can delay processing or trigger backup withholding.",
    contextNote:
      "If your name changed recently (e.g. marriage), update it with the SSA before completing this form.",
    fields: [
      {
        id: "legalName",
        label: "Full Legal Name",
        type: "text",
        placeholder: "e.g. Jane M. Doe",
        required: true,
        helpText:
          "First name, middle initial, and last name exactly as on your tax return.",
      },
    ],
  },
  {
    id: "business",
    title: "Business Name",
    subtitle: "Line 2 of your W-9",
    description:
      "If you operate under a different business name, trade name, or DBA, enter it here. This is the name your clients may know you by.",
    icon: "building",
    whyWeAsk:
      "This helps the requester match the payment recipient to the correct entity in their records.",
    contextNote:
      "Leave blank if your business name is the same as your legal name above.",
    fields: [
      {
        id: "businessName",
        label: "Business / DBA Name",
        type: "text",
        placeholder: "e.g. Doe Consulting LLC",
        helpText: "Optional. Only fill if different from your legal name.",
      },
    ],
  },
  {
    id: "classification",
    title: "Tax Classification",
    subtitle: "Line 3 of your W-9",
    description:
      "Select the federal tax classification that matches your entity. This determines how the IRS treats your reported income.",
    icon: "tag",
    whyWeAsk:
      "Different classifications have different tax obligations. The requester reports income differently based on your entity type.",
    contextNote:
      "Most individuals and freelancers select 'Individual / Sole Proprietor'. If unsure, consult your tax advisor.",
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
        helpText:
          "Check your articles of incorporation or IRS determination letter if unsure.",
      },
    ],
  },
  {
    id: "address",
    title: "Your Mailing Address",
    subtitle: "Lines 5-6 of your W-9",
    description:
      "Where should tax-related correspondence be sent? This address will appear on 1099 forms and IRS communications.",
    icon: "map-pin",
    whyWeAsk:
      "The IRS and the requester use this to mail tax documents. An incorrect address means missed 1099s and potential filing issues.",
    contextNote:
      "Use a stable, long-term address. P.O. Boxes are accepted. If you move, you will need to file a new W-9.",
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
      "Your TIN is how the IRS tracks your tax obligations. For individuals this is your SSN; for businesses, your EIN.",
    icon: "shield",
    whyWeAsk:
      "Without a valid TIN, the requester is legally required to withhold 24% of your payments and remit them to the IRS.",
    contextNote:
      "Your TIN is encrypted with AES-256 and never stored in plaintext. It is only used to populate the form PDF.",
    fields: [
      {
        id: "tinType",
        label: "TIN Type",
        type: "select",
        required: true,
        options: [
          "Social Security Number (SSN)",
          "Employer Identification Number (EIN)",
        ],
        helpText: "Most individuals use their SSN. Businesses typically use their EIN.",
      },
      {
        id: "tin",
        label: "Your TIN",
        type: "text",
        placeholder: "e.g. 123-45-6789",
        required: true,
        helpText:
          "Enter your 9-digit number. It will be masked for your security.",
      },
    ],
  },
  {
    id: "certification",
    title: "Certification",
    subtitle: "Part II of your W-9",
    description:
      "Under penalties of perjury, you certify that the information provided is correct and that you are not subject to backup withholding.",
    icon: "pen",
    whyWeAsk:
      "The IRS requires this certification to validate the form. Without it, the W-9 is considered incomplete.",
    contextNote:
      "Checking the box below is your electronic signature. It carries the same legal weight as a handwritten one.",
    fields: [
      {
        id: "certify",
        label:
          "I certify, under penalties of perjury, that the information on this form is correct and I am a U.S. person",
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
      "The requester needs your TIN to report payments made to you to the IRS. If a company pays you more than $600 as a contractor, they file a 1099-NEC with your TIN. Without it, you may face 24% backup withholding.",
    relatedField: "tin",
  },
  {
    id: "qa2",
    question: "What is backup withholding?",
    answer:
      "Backup withholding means the payer withholds 24% of your payment and sends it to the IRS. This happens if you fail to provide a correct TIN, or if the IRS notifies the payer that you underreported income.",
  },
  {
    id: "qa3",
    question: "I'm a freelancer. What classification do I use?",
    answer:
      "As a freelancer, select 'Individual / Sole Proprietor' unless you've formed a business entity. Single-member LLCs can also use this classification unless you've elected to be taxed as a corporation.",
    relatedField: "taxClassification",
  },
  {
    id: "qa4",
    question: "Can I use a P.O. Box for my address?",
    answer:
      "Yes. The IRS allows P.O. Box addresses on the W-9 since it's used for mailing correspondence, not residency verification.",
    relatedField: "address",
  },
  {
    id: "qa5",
    question: "How is my data protected?",
    answer:
      "All submitted information is encrypted using AES-256 at rest and TLS 1.3 in transit. Your TIN is never stored in plaintext. We comply with SOC 2 Type II standards.",
  },
  {
    id: "qa6",
    question: "What happens after I submit?",
    answer:
      "We generate a filled PDF that maps your responses directly onto the official IRS W-9 layout. You can download it and send it to the requester.",
  },
]

export const PARSING_STEPS: ParsingStep[] = [
  {
    label: "Reading document structure",
    detail: "Extracting layout, fields, and form metadata",
    duration: 1200,
  },
  {
    label: "Understanding context and purpose",
    detail: "Identifying form type, issuer, and requirements",
    duration: 1500,
  },
  {
    label: "Building your personalized flow",
    detail: "Optimizing steps based on what we found",
    duration: 1000,
  },
]
