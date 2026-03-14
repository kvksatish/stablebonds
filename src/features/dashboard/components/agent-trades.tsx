import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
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

export function AgentTrades() {
  const { trades } = useTradingStore()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Agent Trading History</CardTitle>
        <CardDescription>
          Recent autonomous trades executed by Claude AI
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className='h-[350px]'>
          <div className='space-y-4'>
            {trades.map((trade) => (
              <div
                key={trade.id}
                className='flex items-start justify-between gap-4'
              >
                <div className='flex items-start gap-3'>
                  <div
                    className={`mt-1 rounded-full p-1 ${
                      trade.action === 'buy'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : trade.action === 'sell'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                          : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {trade.action === 'buy' ? (
                      <ArrowUpRight className='h-3 w-3' />
                    ) : trade.action === 'sell' ? (
                      <ArrowDownRight className='h-3 w-3' />
                    ) : (
                      <Minus className='h-3 w-3' />
                    )}
                  </div>
                  <div className='space-y-1'>
                    <p className='text-sm font-medium leading-none'>
                      {trade.bondName}
                    </p>
                    <p className='text-xs text-muted-foreground'>
                      {trade.reasoning}
                    </p>
                    <div className='flex gap-2'>
                      <Badge variant='outline' className='text-xs'>
                        {trade.bondType}
                      </Badge>
                      <Badge variant='outline' className='text-xs'>
                        {trade.rating}
                      </Badge>
                      <Badge variant='outline' className='text-xs'>
                        Yield: {trade.yield}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className='text-right shrink-0'>
                  <p className='text-sm font-medium'>{trade.amount}</p>
                  <p
                    className={`text-xs ${
                      trade.expectedReturn.startsWith('+')
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {trade.expectedReturn}
                  </p>
                  <p className='text-xs text-muted-foreground'>
                    {new Date(trade.timestamp).toLocaleDateString(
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
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
