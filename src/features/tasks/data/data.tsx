import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Circle,
  CheckCircle,
  AlertCircle,
  Timer,
  HelpCircle,
  CircleOff,
} from 'lucide-react'

export const labels = [
  {
    value: 'bug',
    label: 'Corporate',
  },
  {
    value: 'feature',
    label: 'Government',
  },
  {
    value: 'documentation',
    label: 'Municipal',
  },
]

export const statuses = [
  {
    label: 'BBB',
    value: 'backlog' as const,
    icon: HelpCircle,
  },
  {
    label: 'A',
    value: 'todo' as const,
    icon: Circle,
  },
  {
    label: 'AA',
    value: 'in progress' as const,
    icon: Timer,
  },
  {
    label: 'AAA',
    value: 'done' as const,
    icon: CheckCircle,
  },
  {
    label: 'NR',
    value: 'canceled' as const,
    icon: CircleOff,
  },
]

export const priorities = [
  {
    label: '2.5% - 3.5%',
    value: 'low' as const,
    icon: ArrowDown,
  },
  {
    label: '3.5% - 5.0%',
    value: 'medium' as const,
    icon: ArrowRight,
  },
  {
    label: '5.0% - 7.5%',
    value: 'high' as const,
    icon: ArrowUp,
  },
  {
    label: '7.5%+',
    value: 'critical' as const,
    icon: AlertCircle,
  },
]
