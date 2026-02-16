import { redirect } from "next/navigation"
import { getFormSession } from "@/lib/session-store"

export default async function SessionRootPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await params
  const session = await getFormSession(sessionId)
  if (!session) {
    redirect("/")
  }

  if (session.stage === "summary") {
    redirect(`/session/${sessionId}/form`)
  }
  if (session.stage === "form") {
    redirect(`/session/${sessionId}/form`)
  }
  if (session.stage === "confirmation") {
    redirect(`/session/${sessionId}/confirmation`)
  }

  redirect(`/session/${sessionId}/intent`)
}
