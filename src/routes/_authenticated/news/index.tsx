import { createFileRoute } from '@tanstack/react-router'
import { NewsAnalysisPage } from '@/features/news-analysis'

export const Route = createFileRoute('/_authenticated/news/')({
  component: NewsAnalysisPage,
})
