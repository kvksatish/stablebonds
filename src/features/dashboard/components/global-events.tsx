import { AlertTriangle, TrendingUp, Info } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useTradingStore } from '@/stores/trading-store'

export function GlobalEvents() {
  const { events } = useTradingStore()

  const severityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className='h-3 w-3 text-destructive' />
      case 'medium':
        return <TrendingUp className='h-3 w-3 text-yellow-500' />
      default:
        return <Info className='h-3 w-3 text-muted-foreground' />
    }
  }

  const severityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'destructive' as const
      case 'medium':
        return 'secondary' as const
      default:
        return 'outline' as const
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Global Events</CardTitle>
        <CardDescription>
          Market events impacting bond investments
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className='h-[350px]'>
          <div className='space-y-4'>
            {events.map((event) => (
              <div
                key={event.id}
                className='space-y-2 rounded-lg border p-3'
              >
                <div className='flex items-start justify-between gap-2'>
                  <div className='flex items-start gap-2'>
                    {severityIcon(event.severity)}
                    <p className='text-sm font-medium leading-tight'>
                      {event.event}
                    </p>
                  </div>
                  <Badge
                    variant={severityColor(event.severity)}
                    className='text-xs shrink-0'
                  >
                    {event.severity}
                  </Badge>
                </div>
                <p className='text-xs text-muted-foreground'>
                  {event.impact}
                </p>
                <div className='flex items-center gap-2'>
                  {event.affectedBondTypes.map((type) => (
                    <Badge
                      key={type}
                      variant='outline'
                      className='text-xs'
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
                <p className='text-xs font-medium text-primary'>
                  AI Recommendation: {event.recommendation}
                </p>
                <p className='text-xs text-muted-foreground'>
                  {new Date(event.timestamp).toLocaleDateString(
                    'en-US',
                    {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    }
                  )}
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
