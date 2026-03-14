import { createFileRoute } from '@tanstack/react-router'
import { AgentTradesPage } from '@/features/agent-trades'

export const Route = createFileRoute('/_authenticated/agent-trades/')({
  component: AgentTradesPage,
})
