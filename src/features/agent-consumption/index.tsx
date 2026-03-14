import { useState, useMemo } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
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
import { Separator } from '@/components/ui/separator'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import {
  Coins,
  IndianRupee,
  Wallet,
  Calculator,
  Cloud,
} from 'lucide-react'
import { useTradingStore } from '@/stores/trading-store'

// --- Mock Data ---

const tokenUsageData = [
  { date: 'Mar 1', input: 8420, output: 4210 },
  { date: 'Mar 2', input: 9150, output: 5320 },
  { date: 'Mar 3', input: 7680, output: 3890 },
  { date: 'Mar 4', input: 11200, output: 6450 },
  { date: 'Mar 5', input: 10350, output: 5780 },
  { date: 'Mar 6', input: 12800, output: 7100 },
  { date: 'Mar 7', input: 9870, output: 4950 },
  { date: 'Mar 8', input: 6540, output: 3200 },
  { date: 'Mar 9', input: 7890, output: 4100 },
  { date: 'Mar 10', input: 13400, output: 7800 },
  { date: 'Mar 11', input: 14200, output: 7650 },
  { date: 'Mar 12', input: 11800, output: 6200 },
  { date: 'Mar 13', input: 10500, output: 5400 },
  { date: 'Mar 14', input: 12450, output: 6890 },
]

const costBreakdownData = [
  { name: 'Bond Analysis', value: 35, amount: 646.63, color: '#6366f1' },
  { name: 'Global Events', value: 25, amount: 461.88, color: '#22c55e' },
  { name: 'Trade Execution', value: 20, amount: 369.50, color: '#f59e0b' },
  { name: 'Portfolio Rebalancing', value: 12, amount: 221.70, color: '#ec4899' },
  { name: 'Risk Assessment', value: 8, amount: 147.80, color: '#8b5cf6' },
]

const usageByModelData = [
  { operation: 'Bond Discovery', input: 42500, output: 28300 },
  { operation: 'Market Analysis', input: 38200, output: 22100 },
  { operation: 'Trade Execution', input: 31800, output: 18500 },
  { operation: 'Risk Assessment', input: 24600, output: 14200 },
  { operation: 'Report Generation', input: 18900, output: 12400 },
]

type OperationType = 'Analysis' | 'Trade' | 'Scan' | 'Report'

interface UsageLogEntry {
  id: string
  timestamp: string
  operation: OperationType
  model: string
  inputTokens: number
  outputTokens: number
  cost: number
  latency: number
  status: 'success' | 'error'
}

const usageLog: UsageLogEntry[] = [
  { id: '1', timestamp: '2026-03-14 14:32:10', operation: 'Analysis', model: 'Claude Opus 4.6', inputTokens: 3240, outputTokens: 1850, cost: 24.50, latency: 1820, status: 'success' },
  { id: '2', timestamp: '2026-03-14 14:28:45', operation: 'Trade', model: 'Claude Opus 4.6', inputTokens: 2180, outputTokens: 980, cost: 15.30, latency: 1240, status: 'success' },
  { id: '3', timestamp: '2026-03-14 14:15:22', operation: 'Scan', model: 'Claude Opus 4.6', inputTokens: 4520, outputTokens: 2340, cost: 32.80, latency: 2150, status: 'success' },
  { id: '4', timestamp: '2026-03-14 13:58:11', operation: 'Report', model: 'Claude Opus 4.6', inputTokens: 5680, outputTokens: 3420, cost: 45.60, latency: 3200, status: 'success' },
  { id: '5', timestamp: '2026-03-14 13:42:30', operation: 'Analysis', model: 'Claude Opus 4.6', inputTokens: 2890, outputTokens: 1640, cost: 21.20, latency: 1580, status: 'success' },
  { id: '6', timestamp: '2026-03-14 13:30:18', operation: 'Trade', model: 'Claude Opus 4.6', inputTokens: 1950, outputTokens: 870, cost: 13.10, latency: 980, status: 'success' },
  { id: '7', timestamp: '2026-03-14 13:15:05', operation: 'Scan', model: 'Claude Opus 4.6', inputTokens: 5100, outputTokens: 2780, cost: 38.40, latency: 2480, status: 'error' },
  { id: '8', timestamp: '2026-03-14 12:58:42', operation: 'Analysis', model: 'Claude Opus 4.6', inputTokens: 3450, outputTokens: 1920, cost: 26.10, latency: 1720, status: 'success' },
  { id: '9', timestamp: '2026-03-14 12:40:33', operation: 'Trade', model: 'Claude Opus 4.6', inputTokens: 2340, outputTokens: 1050, cost: 16.80, latency: 1340, status: 'success' },
  { id: '10', timestamp: '2026-03-14 12:25:19', operation: 'Report', model: 'Claude Opus 4.6', inputTokens: 6200, outputTokens: 3850, cost: 50.20, latency: 3580, status: 'success' },
  { id: '11', timestamp: '2026-03-14 12:10:08', operation: 'Scan', model: 'Claude Opus 4.6', inputTokens: 4180, outputTokens: 2150, cost: 30.50, latency: 2080, status: 'success' },
  { id: '12', timestamp: '2026-03-14 11:55:47', operation: 'Analysis', model: 'Claude Opus 4.6', inputTokens: 2760, outputTokens: 1480, cost: 19.80, latency: 1450, status: 'success' },
  { id: '13', timestamp: '2026-03-14 11:38:22', operation: 'Trade', model: 'Claude Opus 4.6', inputTokens: 2050, outputTokens: 920, cost: 14.20, latency: 1120, status: 'success' },
  { id: '14', timestamp: '2026-03-14 11:20:15', operation: 'Scan', model: 'Claude Opus 4.6', inputTokens: 4780, outputTokens: 2560, cost: 35.60, latency: 2320, status: 'success' },
  { id: '15', timestamp: '2026-03-14 11:05:30', operation: 'Analysis', model: 'Claude Opus 4.6', inputTokens: 3120, outputTokens: 1750, cost: 23.40, latency: 1650, status: 'error' },
  { id: '16', timestamp: '2026-03-14 10:48:12', operation: 'Report', model: 'Claude Opus 4.6', inputTokens: 5420, outputTokens: 3180, cost: 42.30, latency: 3050, status: 'success' },
  { id: '17', timestamp: '2026-03-14 10:30:55', operation: 'Trade', model: 'Claude Opus 4.6', inputTokens: 2480, outputTokens: 1100, cost: 17.50, latency: 1280, status: 'success' },
  { id: '18', timestamp: '2026-03-14 10:15:40', operation: 'Scan', model: 'Claude Opus 4.6', inputTokens: 3950, outputTokens: 2080, cost: 28.90, latency: 1950, status: 'success' },
]

// --- Helpers ---

function getOperationBadgeClass(op: OperationType): string {
  switch (op) {
    case 'Analysis': return 'bg-blue-600 hover:bg-blue-700'
    case 'Trade': return 'bg-emerald-600 hover:bg-emerald-700'
    case 'Scan': return 'bg-amber-600 hover:bg-amber-700'
    case 'Report': return 'bg-purple-600 hover:bg-purple-700'
  }
}

function formatTimestamp(ts: string): string {
  const date = new Date(ts)
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

// --- Custom Tooltips ---

function TokenTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className='rounded-lg border bg-background p-3 shadow-md'>
      <p className='text-sm font-medium mb-1'>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className='text-sm' style={{ color: entry.color }}>
          {entry.name}: {entry.value.toLocaleString('en-IN')} tokens
        </p>
      ))}
      <Separator className='my-1' />
      <p className='text-xs text-muted-foreground'>
        Total: {payload.reduce((s, e) => s + e.value, 0).toLocaleString('en-IN')} tokens
      </p>
    </div>
  )
}

function CostTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: { name: string; value: number; amount: number } }>
}) {
  if (!active || !payload || !payload.length) return null
  const data = payload[0].payload
  return (
    <div className='rounded-lg border bg-background p-3 shadow-md'>
      <p className='text-sm font-medium'>{data.name}</p>
      <p className='text-sm text-muted-foreground'>{data.value}% of total</p>
      <p className='text-sm font-semibold'>{'\u20B9'}{data.amount.toFixed(2)}</p>
    </div>
  )
}

function ModelTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className='rounded-lg border bg-background p-3 shadow-md'>
      <p className='text-sm font-medium mb-1'>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className='text-sm' style={{ color: entry.color }}>
          {entry.name}: {entry.value.toLocaleString('en-IN')}
        </p>
      ))}
    </div>
  )
}

// --- Main Page ---

export function AgentConsumptionPage() {
  const [activeTab, setActiveTab] = useState('all')
  const { totalInputTokens, totalApiCost, walletBalance, apiCallLogs } = useTradingStore()

  // Merge live logs with mock data (live on top)
  const allLogs = useMemo(() => [...apiCallLogs, ...usageLog], [apiCallLogs])

  // Live KPIs: combine mock baseline + live data
  const liveInputTokens = 245832 + totalInputTokens
  const liveCost = 1847.50 + totalApiCost
  const liveWallet = walletBalance
  const todayInputTokens = 12450 + totalInputTokens
  const totalTrades = apiCallLogs.filter(l => l.operation === 'Trade').length
  const costPerTrade = totalTrades > 0 ? (totalApiCost / totalTrades) : 92.38

  const filteredLog = activeTab === 'all'
    ? allLogs
    : allLogs.filter((entry) => {
        if (activeTab === 'analysis') return entry.operation === 'Analysis'
        if (activeTab === 'trades') return entry.operation === 'Trade'
        if (activeTab === 'scans') return entry.operation === 'Scan'
        return true
      })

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
              Agent Consumption
            </h1>
            <p className='text-muted-foreground'>
              AI agent resource usage, token consumption, and API costs
            </p>
          </div>
          <Badge variant='outline' className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium'>
            <Cloud className='h-3.5 w-3.5' />
            Powered by Amazon Bedrock
          </Badge>
        </div>

        {/* KPI Cards */}
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Total Tokens Used
              </CardTitle>
              <Coins className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{liveInputTokens.toLocaleString('en-IN')}</div>
              <p className='text-xs text-muted-foreground'>
                +{todayInputTokens.toLocaleString('en-IN')} today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                API Cost
              </CardTitle>
              <IndianRupee className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{'\u20B9'}{liveCost.toFixed(2)}</div>
              <p className='text-xs text-muted-foreground'>
                +{'\u20B9'}245.30 today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Agent Wallet Balance
              </CardTitle>
              <Wallet className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{'\u20B9'}{liveWallet.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
              <p className='text-xs text-muted-foreground'>
                of {'\u20B9'}50,000 budget
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Cost per Trade
              </CardTitle>
              <Calculator className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{'\u20B9'}{costPerTrade.toFixed(2)} avg</div>
              <p className='text-xs text-muted-foreground'>
                {totalTrades > 0 ? `last ${totalTrades} trades` : 'last 20 trades'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section - 2 column */}
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-7 mt-4'>
          {/* Token Usage Over Time */}
          <Card className='col-span-1 lg:col-span-4'>
            <CardHeader>
              <CardTitle>Token Usage Over Time</CardTitle>
              <CardDescription>
                Daily input and output token consumption (last 14 days)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={320}>
                <AreaChart
                  data={tokenUsageData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id='inputGradient' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.3} />
                      <stop offset='95%' stopColor='#3b82f6' stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id='outputGradient' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#8b5cf6' stopOpacity={0.3} />
                      <stop offset='95%' stopColor='#8b5cf6' stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='3 3' className='stroke-muted' />
                  <XAxis
                    dataKey='date'
                    tick={{ fontSize: 12 }}
                    className='fill-muted-foreground'
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    className='fill-muted-foreground'
                    tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<TokenTooltip />} />
                  <Legend
                    verticalAlign='top'
                    height={36}
                    formatter={(value: string) => (
                      <span className='text-sm text-foreground'>{value}</span>
                    )}
                  />
                  <Area
                    type='monotone'
                    dataKey='input'
                    name='Input Tokens'
                    stackId='1'
                    stroke='#3b82f6'
                    strokeWidth={2}
                    fill='url(#inputGradient)'
                  />
                  <Area
                    type='monotone'
                    dataKey='output'
                    name='Output Tokens'
                    stackId='1'
                    stroke='#8b5cf6'
                    strokeWidth={2}
                    fill='url(#outputGradient)'
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Cost Breakdown Pie Chart */}
          <Card className='col-span-1 lg:col-span-3'>
            <CardHeader>
              <CardTitle>Cost Breakdown by Category</CardTitle>
              <CardDescription>
                How API costs are distributed across operations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={320}>
                <PieChart>
                  <Pie
                    data={costBreakdownData}
                    cx='50%'
                    cy='45%'
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey='value'
                    label={(props: any) =>
                      `${props.name ?? ''} ${((props.percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {costBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CostTooltip />} />
                  <Legend
                    verticalAlign='bottom'
                    height={36}
                    formatter={(value: string) => {
                      const item = costBreakdownData.find((d) => d.name === value)
                      return (
                        <span className='text-sm text-foreground'>
                          {value} ({'\u20B9'}{item?.amount.toFixed(0)})
                        </span>
                      )
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Usage by Model Bar Chart */}
        <Card className='mt-4'>
          <CardHeader>
            <CardTitle>Usage by Operation</CardTitle>
            <CardDescription>
              Input vs output token consumption across different operations (Claude Opus 4.6 via Bedrock)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart
                data={usageByModelData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray='3 3' className='stroke-muted' />
                <XAxis
                  dataKey='operation'
                  tick={{ fontSize: 12 }}
                  className='fill-muted-foreground'
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  className='fill-muted-foreground'
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<ModelTooltip />} />
                <Legend
                  verticalAlign='top'
                  height={36}
                  formatter={(value: string) => (
                    <span className='text-sm text-foreground'>{value}</span>
                  )}
                />
                <Bar dataKey='input' name='Input Tokens' fill='#3b82f6' radius={[4, 4, 0, 0]} />
                <Bar dataKey='output' name='Output Tokens' fill='#8b5cf6' radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Usage History Table */}
        <Card className='mt-4'>
          <CardHeader>
            <CardTitle>Usage History</CardTitle>
            <CardDescription>
              Detailed log of all API calls made by the AI agent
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
                  All ({usageLog.length})
                </TabsTrigger>
                <TabsTrigger value='analysis'>
                  Analysis ({usageLog.filter((e) => e.operation === 'Analysis').length})
                </TabsTrigger>
                <TabsTrigger value='trades'>
                  Trades ({usageLog.filter((e) => e.operation === 'Trade').length})
                </TabsTrigger>
                <TabsTrigger value='scans'>
                  Scans ({usageLog.filter((e) => e.operation === 'Scan').length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className='space-y-0'>
                {/* Desktop Table */}
                <div className='hidden md:block'>
                  <div className='grid grid-cols-[140px_90px_130px_90px_90px_80px_80px_80px] gap-2 items-center py-2 px-4 border-b bg-muted/50 text-xs font-medium text-muted-foreground uppercase tracking-wider'>
                    <div>Timestamp</div>
                    <div>Operation</div>
                    <div>Model</div>
                    <div>Input</div>
                    <div>Output</div>
                    <div>Cost</div>
                    <div>Latency</div>
                    <div>Status</div>
                  </div>
                  <ScrollArea className='h-[400px]'>
                    {filteredLog.map((entry) => (
                      <div
                        key={entry.id}
                        className='grid grid-cols-[140px_90px_130px_90px_90px_80px_80px_80px] gap-2 items-center py-3 px-4 border-b last:border-b-0 hover:bg-muted/50 transition-colors text-sm'
                      >
                        <div className='text-xs text-muted-foreground'>
                          {formatTimestamp(entry.timestamp)}
                        </div>
                        <div>
                          <Badge
                            variant='default'
                            className={getOperationBadgeClass(entry.operation)}
                          >
                            {entry.operation}
                          </Badge>
                        </div>
                        <div className='text-xs font-mono'>{entry.model}</div>
                        <div className='font-mono'>
                          {entry.inputTokens.toLocaleString('en-IN')}
                        </div>
                        <div className='font-mono'>
                          {entry.outputTokens.toLocaleString('en-IN')}
                        </div>
                        <div className='font-mono font-medium'>
                          {'\u20B9'}{entry.cost.toFixed(2)}
                        </div>
                        <div className='font-mono text-muted-foreground'>
                          {entry.latency}ms
                        </div>
                        <div>
                          <Badge
                            variant={entry.status === 'success' ? 'default' : 'destructive'}
                            className={
                              entry.status === 'success'
                                ? 'bg-emerald-600 hover:bg-emerald-700'
                                : ''
                            }
                          >
                            {entry.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {filteredLog.length === 0 && (
                      <div className='py-8 text-center text-muted-foreground'>
                        No entries found
                      </div>
                    )}
                  </ScrollArea>
                </div>

                {/* Mobile Card View */}
                <div className='md:hidden'>
                  <ScrollArea className='h-[500px]'>
                    {filteredLog.map((entry) => (
                      <Card key={entry.id} className='mb-3'>
                        <CardContent className='p-4 space-y-2'>
                          <div className='flex items-center justify-between'>
                            <Badge
                              variant='default'
                              className={getOperationBadgeClass(entry.operation)}
                            >
                              {entry.operation}
                            </Badge>
                            <Badge
                              variant={entry.status === 'success' ? 'default' : 'destructive'}
                              className={
                                entry.status === 'success'
                                  ? 'bg-emerald-600 hover:bg-emerald-700'
                                  : ''
                              }
                            >
                              {entry.status}
                            </Badge>
                          </div>
                          <div className='text-xs text-muted-foreground'>
                            {formatTimestamp(entry.timestamp)}
                          </div>
                          <Separator />
                          <div className='grid grid-cols-2 gap-2 text-sm'>
                            <div>
                              <span className='text-muted-foreground'>Model: </span>
                              <span className='text-xs font-mono'>{entry.model}</span>
                            </div>
                            <div>
                              <span className='text-muted-foreground'>Cost: </span>
                              <span className='font-medium'>{'\u20B9'}{entry.cost.toFixed(2)}</span>
                            </div>
                            <div>
                              <span className='text-muted-foreground'>Input: </span>
                              <span className='font-mono'>{entry.inputTokens.toLocaleString('en-IN')}</span>
                            </div>
                            <div>
                              <span className='text-muted-foreground'>Output: </span>
                              <span className='font-mono'>{entry.outputTokens.toLocaleString('en-IN')}</span>
                            </div>
                            <div>
                              <span className='text-muted-foreground'>Latency: </span>
                              <span className='font-mono'>{entry.latency}ms</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {filteredLog.length === 0 && (
                      <div className='py-8 text-center text-muted-foreground'>
                        No entries found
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
