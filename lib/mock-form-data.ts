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
  description: string
  icon: string
  fields: FormField[]
}

export interface QAItem {
  id: string
  question: string
  answer: string
  relatedField?: string
}

export const MOCK_FORM_STEPS: FormStep[] = [
  {
    id: "personal",
    title: "Personal Information",
    description: "Basic identity and contact details extracted from the form.",
    icon: "user",
    fields: [
      { id: "firstName", label: "First Name", type: "text", placeholder: "e.g. Jane", required: true },
      { id: "lastName", label: "Last Name", type: "text", placeholder: "e.g. Doe", required: true },
      { id: "dob", label: "Date of Birth", type: "date", required: true },
      { id: "ssn", label: "SSN (Last 4)", type: "text", placeholder: "1234", helpText: "Only last 4 digits required for verification." },
      { id: "email", label: "Email Address", type: "email", placeholder: "jane@example.com", required: true },
      { id: "phone", label: "Phone Number", type: "phone", placeholder: "(555) 123-4567" },
    ],
  },
  {
    id: "address",
    title: "Address & Residency",
    description: "Current and previous addresses for residency verification.",
    icon: "map-pin",
    fields: [
      { id: "street", label: "Street Address", type: "text", placeholder: "123 Main St", required: true },
      { id: "apt", label: "Apt / Suite / Unit", type: "text", placeholder: "Apt 4B" },
      { id: "city", label: "City", type: "text", placeholder: "San Francisco", required: true },
      {
        id: "state",
        label: "State",
        type: "select",
        required: true,
        options: ["California", "New York", "Texas", "Florida", "Illinois", "Pennsylvania", "Ohio", "Georgia", "Washington", "Other"],
      },
      { id: "zip", label: "ZIP Code", type: "text", placeholder: "94102", required: true },
      { id: "residencySince", label: "Residing Since", type: "date" },
    ],
  },
  {
    id: "employment",
    title: "Employment & Income",
    description: "Employment status and income details for the application.",
    icon: "briefcase",
    fields: [
      {
        id: "employmentStatus",
        label: "Employment Status",
        type: "select",
        required: true,
        options: ["Full-Time Employee", "Part-Time Employee", "Self-Employed", "Unemployed", "Retired", "Student"],
      },
      { id: "employer", label: "Employer Name", type: "text", placeholder: "Acme Corp" },
      { id: "jobTitle", label: "Job Title", type: "text", placeholder: "Software Engineer" },
      { id: "annualIncome", label: "Annual Income ($)", type: "number", placeholder: "85000", required: true },
      { id: "startDate", label: "Employment Start Date", type: "date" },
    ],
  },
  {
    id: "additional",
    title: "Additional Details",
    description: "Supplementary information and declarations.",
    icon: "file-text",
    fields: [
      {
        id: "purpose",
        label: "Purpose of Application",
        type: "select",
        required: true,
        options: ["Personal Loan", "Mortgage", "Auto Loan", "Business Loan", "Line of Credit", "Other"],
      },
      { id: "amount", label: "Requested Amount ($)", type: "number", placeholder: "50000" },
      { id: "notes", label: "Additional Notes", type: "textarea", placeholder: "Anything else you'd like us to know..." },
      { id: "consent", label: "I confirm all information is accurate and complete", type: "checkbox", required: true },
    ],
  },
]

export const MOCK_QA_ITEMS: QAItem[] = [
  {
    id: "qa1",
    question: "Why is my SSN needed on this form?",
    answer: "The last 4 digits of your SSN are used for identity verification purposes only. This is a standard requirement for financial applications and is protected under federal privacy regulations.",
    relatedField: "ssn",
  },
  {
    id: "qa2",
    question: "What counts as annual income?",
    answer: "Annual income includes your gross salary, bonuses, commissions, rental income, investment returns, and any other regular sources of income before taxes. If self-employed, use your net business income.",
    relatedField: "annualIncome",
  },
  {
    id: "qa3",
    question: "Can I list a PO Box as my address?",
    answer: "A PO Box alone cannot be used as a primary address for this application. You must provide a physical residential address. A PO Box can be added in the notes section as a mailing preference.",
    relatedField: "street",
  },
  {
    id: "qa4",
    question: "What if I have multiple employers?",
    answer: "List your primary employer (where you earn the most income). You can mention additional employment in the Additional Notes section at the end of the form.",
    relatedField: "employer",
  },
  {
    id: "qa5",
    question: "How is my data protected?",
    answer: "All submitted information is encrypted using AES-256 encryption at rest and TLS 1.3 in transit. We comply with SOC 2 Type II standards and never share your data with unauthorized third parties.",
  },
  {
    id: "qa6",
    question: "What documents should I have ready?",
    answer: "For the best experience, have these ready: a government-issued photo ID, your most recent pay stub or tax return, proof of address (utility bill or bank statement), and your Social Security number.",
  },
]

export const PARSING_STEPS = [
  { label: "Uploading document", duration: 800 },
  { label: "Detecting document type", duration: 1200 },
  { label: "Extracting form fields", duration: 1500 },
  { label: "Mapping field relationships", duration: 1000 },
  { label: "Generating smart fill flow", duration: 1300 },
  { label: "Preparing contextual Q&A", duration: 900 },
]
