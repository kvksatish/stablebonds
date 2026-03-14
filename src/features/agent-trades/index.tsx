import { useMemo, useState } from 'react'
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
// import { Separator } from '@/components/ui/separator'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { useTradingStore } from '@/stores/trading-store'
import type { AgentTrade } from '@/stores/trading-store'
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Target,
  Activity,
} from 'lucide-react'

// --- Mock data for charts ---

const portfolioPerformanceData = [
  { month: 'Apr', value: 38.5 },
  { month: 'May', value: 40.2 },
  { month: 'Jun', value: 39.8 },
  { month: 'Jul', value: 42.1 },
  { month: 'Aug', value: 41.5 },
  { month: 'Sep', value: 43.8 },
  { month: 'Oct', value: 44.2 },
  { month: 'Nov', value: 43.0 },
  { month: 'Dec', value: 45.6 },
  { month: 'Jan', value: 46.8 },
  { month: 'Feb', value: 48.1 },
  { month: 'Mar', value: 50.3 },
]

const tradeDistributionData = [
  { name: 'Corporate', value: 45, color: '#6366f1' },
  { name: 'Government', value: 35, color: '#22c55e' },
  { name: 'Municipal', value: 20, color: '#f59e0b' },
]

// --- Helpers ---

function formatINR(value: number): string {
  const absValue = Math.abs(value)
  if (absValue >= 10000000) {
    return `${(value / 10000000).toFixed(2)} Cr`
  }
  if (absValue >= 100000) {
    return `${(value / 100000).toFixed(2)} L`
  }
  return absValue.toLocaleString('en-IN')
}

function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function getActionBadgeVariant(action: string) {
  if (action === 'buy') return 'default' as const
  if (action === 'sell') return 'destructive' as const
  return 'secondary' as const
}

function getStatusBadgeVariant(status: string) {
  if (status === 'executed') return 'default' as const
  if (status === 'pending') return 'secondary' as const
  return 'destructive' as const
}

function getRatingColor(rating: string): string {
  if (rating.startsWith('AAA')) return 'text-emerald-600'
  if (rating.startsWith('AA')) return 'text-green-600'
  if (rating.startsWith('A')) return 'text-blue-600'
  if (rating.startsWith('BBB')) return 'text-amber-600'
  return 'text-red-600'
}

function getReturnColor(ret: string): string {
  if (ret.startsWith('+')) return 'text-emerald-600'
  if (ret.startsWith('-')) return 'text-red-600'
  return 'text-muted-foreground'
}

// --- Custom Tooltip ---

function PortfolioTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className='rounded-lg border bg-background p-3 shadow-md'>
      <p className='text-sm font-medium'>{label}</p>
      <p className='text-sm text-emerald-600 font-semibold'>
        {'\u20B9'}{payload[0].value.toFixed(1)} L
      </p>
    </div>
  )
}

// --- Trade Row ---

function TradeRow({ trade }: { trade: AgentTrade }) {
  return (
    <div className='grid grid-cols-[80px_1fr_100px_70px_110px_90px_70px_90px_140px_1fr_90px] gap-2 items-center py-3 px-4 border-b last:border-b-0 hover:bg-muted/50 transition-colors text-sm'>
      <div>
        <Badge
          variant={getActionBadgeVariant(trade.action)}
          className={
            trade.action === 'buy'
              ? 'bg-emerald-600 hover:bg-emerald-700'
              : trade.action === 'sell'
                ? 'bg-red-600 hover:bg-red-700'
                : ''
          }
        >
          {trade.action.toUpperCase()}
        </Badge>
      </div>
      <div className='font-medium truncate'>{trade.bondName}</div>
      <div>
        <Badge variant='outline'>{trade.bondType}</Badge>
      </div>
      <div className={`font-medium ${getRatingColor(trade.rating)}`}>
        {trade.rating}
      </div>
      <div className='font-mono'>{trade.amount}</div>
      <div className='font-mono'>{trade.price}</div>
      <div className='text-muted-foreground'>{trade.yield}</div>
      <div className={`font-semibold ${getReturnColor(trade.expectedReturn)}`}>
        {trade.expectedReturn}
      </div>
      <div className='text-xs text-muted-foreground'>
        {formatTimestamp(trade.timestamp)}
      </div>
      <div
        className='text-xs text-muted-foreground truncate'
        title={trade.reasoning}
      >
        {trade.reasoning}
      </div>
      <div>
        <Badge variant={getStatusBadgeVariant(trade.status)}>
          {trade.status}
        </Badge>
      </div>
    </div>
  )
}

// --- Mobile Trade Card ---

function TradeCard({ trade }: { trade: AgentTrade }) {
  return (
    <Card className='mb-3'>
      <CardContent className='p-4 space-y-2'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Badge
              variant={getActionBadgeVariant(trade.action)}
              className={
                trade.action === 'buy'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : trade.action === 'sell'
                    ? 'bg-red-600 hover:bg-red-700'
                    : ''
              }
            >
              {trade.action.toUpperCase()}
            </Badge>
            <span className='font-medium'>{trade.bondName}</span>
          </div>
          <Badge variant={getStatusBadgeVariant(trade.status)}>
            {trade.status}
          </Badge>
        </div>
        <div className='grid grid-cols-2 gap-2 text-sm'>
          <div>
            <span className='text-muted-foreground'>Type: </span>
            <Badge variant='outline' className='ml-1'>
              {trade.bondType}
            </Badge>
          </div>
          <div>
            <span className='text-muted-foreground'>Rating: </span>
            <span className={getRatingColor(trade.rating)}>
              {trade.rating}
            </span>
          </div>
          <div>
            <span className='text-muted-foreground'>Amount: </span>
            <span className='font-mono'>{trade.amount}</span>
          </div>
          <div>
            <span className='text-muted-foreground'>Price: </span>
            <span className='font-mono'>{trade.price}</span>
          </div>
          <div>
            <span className='text-muted-foreground'>Yield: </span>
            {trade.yield}
          </div>
          <div>
            <span className='text-muted-foreground'>Return: </span>
            <span
              className={`font-semibold ${getReturnColor(trade.expectedReturn)}`}
            >
              {trade.expectedReturn}
            </span>
          </div>
        </div>
        <div className='text-xs text-muted-foreground'>
          {formatTimestamp(trade.timestamp)}
        </div>
        <p className='text-xs text-muted-foreground line-clamp-2'>
          {trade.reasoning}
        </p>
      </CardContent>
    </Card>
  )
}

// --- Main Page ---

export function AgentTradesPage() {
  const { trades } = useTradingStore()
  const [activeTab, setActiveTab] = useState('all')

  const filteredTrades = useMemo(() => {
    if (activeTab === 'buys') return trades.filter((t) => t.action === 'buy')
    if (activeTab === 'sells') return trades.filter((t) => t.action === 'sell')
    return trades
  }, [trades, activeTab])

  // Computed KPIs
  const kpis = useMemo(() => {
    const totalTrades = trades.length
    const wins = trades.filter((t) =>
      t.expectedReturn.startsWith('+')
    ).length
    const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0

    const returns = trades
      .map((t) => parseFloat(t.expectedReturn.replace('%', '')))
      .filter((n) => !isNaN(n))
    const avgReturn =
      returns.length > 0
        ? returns.reduce((a, b) => a + b, 0) / returns.length
        : 0

    // Compute total P&L from amounts and returns
    const totalPnl = trades.reduce((sum, t) => {
      const amount = parseFloat(
        t.amount.replace(/[^\d.-]/g, '')
      )
      const ret = parseFloat(t.expectedReturn.replace('%', ''))
      if (isNaN(amount) || isNaN(ret)) return sum
      return sum + (amount * ret) / 100
    }, 0)

    return { totalTrades, winRate, avgReturn, totalPnl }
  }, [trades])

  return (
    <>
      <Header>
        <div className='ms-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              Agent Trading History
            </h1>
            <p className='text-muted-foreground'>
              Complete log of AI agent trades and portfolio performance
            </p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Total Trades Executed
              </CardTitle>
              <Activity className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{kpis.totalTrades}</div>
              <p className='text-xs text-muted-foreground'>
                Across all bond types
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Portfolio P&L
              </CardTitle>
              {kpis.totalPnl >= 0 ? (
                <TrendingUp className='h-4 w-4 text-emerald-600' />
              ) : (
                <TrendingDown className='h-4 w-4 text-red-600' />
              )}
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${kpis.totalPnl >= 0 ? 'text-emerald-600' : 'text-red-600'}`}
              >
                {kpis.totalPnl >= 0 ? '+' : ''}
                {'\u20B9'}
                {formatINR(kpis.totalPnl)}
              </div>
              <p className='text-xs text-muted-foreground'>
                Unrealized + Realized
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Win Rate</CardTitle>
              <Target className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>
                {kpis.winRate.toFixed(1)}%
              </div>
              <p className='text-xs text-muted-foreground'>
                Profitable trades ratio
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Avg. Return per Trade
              </CardTitle>
              <BarChart3 className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${kpis.avgReturn >= 0 ? 'text-emerald-600' : 'text-red-600'}`}
              >
                {kpis.avgReturn >= 0 ? '+' : ''}
                {kpis.avgReturn.toFixed(2)}%
              </div>
              <p className='text-xs text-muted-foreground'>
                Mean expected return
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-7 mt-4'>
          {/* Portfolio Performance Area Chart */}
          <Card className='col-span-1 lg:col-span-4'>
            <CardHeader>
              <CardTitle>Portfolio Performance</CardTitle>
              <CardDescription>
                Portfolio value over last 12 months (in Lakhs)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={320}>
                <AreaChart
                  data={portfolioPerformanceData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id='portfolioGradient'
                      x1='0'
                      y1='0'
                      x2='0'
                      y2='1'
                    >
                      <stop
                        offset='5%'
                        stopColor='#22c55e'
                        stopOpacity={0.3}
                      />
                      <stop
                        offset='95%'
                        stopColor='#22c55e'
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray='3 3'
                    className='stroke-muted'
                  />
                  <XAxis
                    dataKey='month'
                    tick={{ fontSize: 12 }}
                    className='fill-muted-foreground'
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    className='fill-muted-foreground'
                    tickFormatter={(v: number) => `${'\u20B9'}${v}L`}
                  />
                  <Tooltip content={<PortfolioTooltip />} />
                  <Area
                    type='monotone'
                    dataKey='value'
                    stroke='#22c55e'
                    strokeWidth={2}
                    fill='url(#portfolioGradient)'
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Trade Distribution Pie Chart */}
          <Card className='col-span-1 lg:col-span-3'>
            <CardHeader>
              <CardTitle>Trade Distribution</CardTitle>
              <CardDescription>By bond type allocation</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={320}>
                <PieChart>
                  <Pie
                    data={tradeDistributionData}
                    cx='50%'
                    cy='45%'
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey='value'
                    label={(props: any) =>
                      `${props.name ?? ''} ${((props.percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {tradeDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any) => [`${value ?? 0}%`, 'Allocation']}
                  />
                  <Legend
                    verticalAlign='bottom'
                    height={36}
                    formatter={(value: string) => (
                      <span className='text-sm text-foreground'>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Trading History Table */}
        <Card className='mt-4'>
          <CardHeader>
            <CardTitle>Trading History</CardTitle>
            <CardDescription>
              All trades executed by the AI trading agent
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className='space-y-4'
            >
              <TabsList>
                <TabsTrigger value='all'>
                  All Trades ({trades.length})
                </TabsTrigger>
                <TabsTrigger value='buys'>
                  Buys ({trades.filter((t) => t.action === 'buy').length})
                </TabsTrigger>
                <TabsTrigger value='sells'>
                  Sells ({trades.filter((t) => t.action === 'sell').length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className='space-y-0'>
                {/* Desktop Table */}
                <div className='hidden xl:block'>
                  <div className='grid grid-cols-[80px_1fr_100px_70px_110px_90px_70px_90px_140px_1fr_90px] gap-2 items-center py-2 px-4 border-b bg-muted/50 text-xs font-medium text-muted-foreground uppercase tracking-wider'>
                    <div>Action</div>
                    <div>Bond Name</div>
                    <div>Type</div>
                    <div>Rating</div>
                    <div>Amount</div>
                    <div>Price</div>
                    <div>Yield</div>
                    <div>Return</div>
                    <div>Timestamp</div>
                    <div>AI Reasoning</div>
                    <div>Status</div>
                  </div>
                  <ScrollArea className='h-[400px]'>
                    {filteredTrades.map((trade) => (
                      <TradeRow key={trade.id} trade={trade} />
                    ))}
                    {filteredTrades.length === 0 && (
                      <div className='py-8 text-center text-muted-foreground'>
                        No trades found
                      </div>
                    )}
                  </ScrollArea>
                </div>

                {/* Mobile Card View */}
                <div className='xl:hidden'>
                  <ScrollArea className='h-[500px]'>
                    {filteredTrades.map((trade) => (
                      <TradeCard key={trade.id} trade={trade} />
                    ))}
                    {filteredTrades.length === 0 && (
                      <div className='py-8 text-center text-muted-foreground'>
                        No trades found
                      </div>
                    )}
                  </ScrollArea>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
