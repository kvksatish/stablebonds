import { createFileRoute } from '@tanstack/react-router'
import { AgentConsumptionPage } from '@/features/agent-consumption'

export const Route = createFileRoute('/_authenticated/agent-consumption/')({
  component: AgentConsumptionPage,
})
