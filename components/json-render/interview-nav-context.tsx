import { createContext, useContext } from "react"

interface InterviewNavContextValue {
  canGoBack: boolean
  isStreaming: boolean
  onGoBack: () => void
}

export const InterviewNavContext = createContext<InterviewNavContextValue>({
  canGoBack: false,
  isStreaming: false,
  onGoBack: () => {},
})

export function useInterviewNav() {
  return useContext(InterviewNavContext)
}
