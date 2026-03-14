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
import { useTradingStore, type GlobalEvent } from '@/stores/trading-store'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Activity,
  Landmark,
  BarChart3,
  AlertTriangle,
} from 'lucide-react'

// ---------- Static Data ----------

const yieldCurveData = [
  { tenure: '1Y', government: 6.85, corporateAAA: 7.25 },
  { tenure: '2Y', government: 6.92, corporateAAA: 7.38 },
  { tenure: '3Y', government: 7.01, corporateAAA: 7.52 },
  { tenure: '5Y', government: 7.08, corporateAAA: 7.65 },
  { tenure: '7Y', government: 7.10, corporateAAA: 7.72 },
  { tenure: '10Y', government: 7.12, corporateAAA: 7.80 },
  { tenure: '20Y', government: 7.18, corporateAAA: 7.92 },
  { tenure: '30Y', government: 7.22, corporateAAA: 8.05 },
]

const sectorRiskData = [
  { sector: 'Banking', risk: 35 },
  { sector: 'Infrastructure', risk: 62 },
  { sector: 'Technology', risk: 45 },
  { sector: 'Energy', risk: 58 },
  { sector: 'FMCG', risk: 22 },
  { sector: 'Real Estate', risk: 78 },
]

const marketImpactData = [
  { category: 'Rate Decision', impact: 65 },
  { category: 'Inflation', impact: -42 },
  { category: 'Geopolitical', impact: -68 },
  { category: 'Credit Rating', impact: 48 },
  { category: 'Fiscal Policy', impact: 30 },
]

// ---------- Sub-components ----------

function SentimentBadge({ sentiment }: { sentiment: string }) {
  const config: Record<string, { color: string; icon: React.ReactNode }> = {
    Bullish: {
      color: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
      icon: <TrendingUp className='mr-1 h-3.5 w-3.5' />,
    },
    Bearish: {
      color: 'bg-red-500/15 text-red-600 border-red-500/30',
      icon: <TrendingDown className='mr-1 h-3.5 w-3.5' />,
    },
    Neutral: {
      color: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
      icon: <Minus className='mr-1 h-3.5 w-3.5' />,
    },
  }
  const c = config[sentiment] ?? config.Neutral
  return (
    <Badge variant='outline' className={`${c.color} text-sm font-semibold`}>
      {c.icon}
      {sentiment}
    </Badge>
  )
}

function SeverityBadge({ severity }: { severity: string }) {
  const colors: Record<string, string> = {
    high: 'bg-red-500/15 text-red-600 border-red-500/30',
    medium: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
    low: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  }
  return (
    <Badge
      variant='outline'
      className={`${colors[severity] ?? colors.low} text-xs font-medium uppercase`}
    >
      {severity}
    </Badge>
  )
}

function EventCard({ event }: { event: GlobalEvent }) {
  return (
    <Card className='flex flex-col'>
      <CardHeader className='pb-3'>
        <div className='flex items-center justify-between'>
          <SeverityBadge severity={event.severity} />
          <span className='text-xs text-muted-foreground'>
            {new Date(event.timestamp).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
        <CardTitle className='mt-2 text-base leading-snug'>
          {event.event}
        </CardTitle>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col gap-3'>
        <p className='text-sm text-muted-foreground'>{event.impact}</p>

        <div className='flex flex-wrap gap-1.5'>
          {event.affectedBondTypes.map((type) => (
            <Badge key={type} variant='secondary' className='text-xs'>
              {type}
            </Badge>
          ))}
        </div>

        <div className='mt-auto rounded-md border border-blue-500/20 bg-blue-500/5 p-3'>
          <p className='text-xs font-semibold text-blue-600 dark:text-blue-400'>
            AI Recommendation
          </p>
          <p className='mt-1 text-sm'>{event.recommendation}</p>
        </div>
      </CardContent>
    </Card>
  )
}

// ---------- Custom Tooltip for Market Impact ----------

function ImpactTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const value = payload[0].value
  return (
    <div className='rounded-lg border bg-background p-3 shadow-md'>
      <p className='text-sm font-medium'>{label}</p>
      <p
        className={`text-sm font-bold ${value >= 0 ? 'text-emerald-600' : 'text-red-600'}`}
      >
        Impact: {value > 0 ? '+' : ''}
        {value}
      </p>
    </div>
  )
}

// ---------- Main Page ----------

export function NewsAnalysisPage() {
  const { events } = useTradingStore()

  const highImpactEvents = events.filter((e) => e.severity === 'high')
  const corporateEvents = events.filter((e) =>
    e.affectedBondTypes.includes('Corporate')
  )
  const governmentEvents = events.filter((e) =>
    e.affectedBondTypes.includes('Government')
  )

  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header>
        <div className='ms-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      {/* ===== Main ===== */}
      <Main>
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              News &amp; Analysis
            </h1>
            <p className='text-muted-foreground'>
              Real-time market intelligence and bond analytics for the Indian
              fixed-income market.
            </p>
          </div>
        </div>

        {/* ===== Market Sentiment KPIs ===== */}
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Market Sentiment
              </CardTitle>
              <Activity className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='mb-1 text-2xl font-bold'>Bullish</div>
              <SentimentBadge sentiment='Bullish' />
              <p className='mt-2 text-xs text-muted-foreground'>
                Based on 24 market signals
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                RBI Repo Rate
              </CardTitle>
              <Landmark className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>6.50%</div>
              <p className='text-xs text-muted-foreground'>
                Unchanged since Feb 2025
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                10Y G-Sec Yield
              </CardTitle>
              <BarChart3 className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>7.12%</div>
              <p className='text-xs text-emerald-600'>
                -3 bps from yesterday
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Credit Spread
              </CardTitle>
              <AlertTriangle className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>+125 bps</div>
              <p className='text-xs text-red-600'>+8 bps from last week</p>
            </CardContent>
          </Card>
        </div>

        <Separator className='my-6' />

        {/* ===== Charts Section ===== */}
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
          {/* Yield Curve */}
          <Card>
            <CardHeader>
              <CardTitle>Yield Curve</CardTitle>
              <CardDescription>
                Government vs Corporate AAA yield across tenures
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={320}>
                <LineChart
                  data={yieldCurveData}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <defs>
                    <linearGradient
                      id='govGradient'
                      x1='0'
                      y1='0'
                      x2='1'
                      y2='0'
                    >
                      <stop offset='0%' stopColor='#3b82f6' />
                      <stop offset='100%' stopColor='#6366f1' />
                    </linearGradient>
                    <linearGradient
                      id='corpGradient'
                      x1='0'
                      y1='0'
                      x2='1'
                      y2='0'
                    >
                      <stop offset='0%' stopColor='#f59e0b' />
                      <stop offset='100%' stopColor='#ef4444' />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray='3 3'
                    className='stroke-muted'
                  />
                  <XAxis
                    dataKey='tenure'
                    className='text-xs'
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    domain={[6.5, 8.5]}
                    className='text-xs'
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: any) => [`${value ?? 0}%`]}
                  />
                  <Legend />
                  <Line
                    type='monotone'
                    dataKey='government'
                    name='Government'
                    stroke='url(#govGradient)'
                    strokeWidth={2.5}
                    dot={{ fill: '#3b82f6', r: 4 }}
                    activeDot={{ r: 6, fill: '#3b82f6' }}
                  />
                  <Line
                    type='monotone'
                    dataKey='corporateAAA'
                    name='Corporate AAA'
                    stroke='url(#corpGradient)'
                    strokeWidth={2.5}
                    dot={{ fill: '#f59e0b', r: 4 }}
                    activeDot={{ r: 6, fill: '#f59e0b' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sector Risk Radar */}
          <Card>
            <CardHeader>
              <CardTitle>Sector Risk Radar</CardTitle>
              <CardDescription>
                Risk assessment score by bond sector (0-100 scale)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={320}>
                <RadarChart
                  cx='50%'
                  cy='50%'
                  outerRadius='75%'
                  data={sectorRiskData}
                >
                  <PolarGrid
                    className='stroke-muted'
                    gridType='polygon'
                  />
                  <PolarAngleAxis
                    dataKey='sector'
                    className='text-xs'
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    className='text-xs'
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                  />
                  <Radar
                    name='Risk Score'
                    dataKey='risk'
                    stroke='#8b5cf6'
                    fill='#8b5cf6'
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Separator className='my-6' />

        {/* ===== Market Impact Analysis ===== */}
        <Card>
          <CardHeader>
            <CardTitle>Market Impact Analysis</CardTitle>
            <CardDescription>
              How recent macro events impact Indian bond categories (positive vs
              negative)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={320}>
              <BarChart
                data={marketImpactData}
                margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
              >
                <defs>
                  <linearGradient
                    id='positiveBar'
                    x1='0'
                    y1='0'
                    x2='0'
                    y2='1'
                  >
                    <stop offset='0%' stopColor='#10b981' stopOpacity={0.9} />
                    <stop offset='100%' stopColor='#10b981' stopOpacity={0.5} />
                  </linearGradient>
                  <linearGradient
                    id='negativeBar'
                    x1='0'
                    y1='0'
                    x2='0'
                    y2='1'
                  >
                    <stop offset='0%' stopColor='#ef4444' stopOpacity={0.5} />
                    <stop offset='100%' stopColor='#ef4444' stopOpacity={0.9} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray='3 3'
                  className='stroke-muted'
                />
                <XAxis
                  dataKey='category'
                  className='text-xs'
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis
                  domain={[-100, 100]}
                  className='text-xs'
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip content={<ImpactTooltip />} />
                <Bar dataKey='impact' radius={[4, 4, 0, 0]}>
                  {marketImpactData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.impact >= 0
                          ? 'url(#positiveBar)'
                          : 'url(#negativeBar)'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Separator className='my-6' />

        {/* ===== Global Events Feed ===== */}
        <Card>
          <CardHeader>
            <CardTitle>Global Events Feed</CardTitle>
            <CardDescription>
              AI-curated market events with impact analysis and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue='all' className='space-y-4'>
              <TabsList>
                <TabsTrigger value='all'>All Events</TabsTrigger>
                <TabsTrigger value='high'>High Impact</TabsTrigger>
                <TabsTrigger value='corporate'>Corporate</TabsTrigger>
                <TabsTrigger value='government'>Government</TabsTrigger>
              </TabsList>

              <TabsContent value='all'>
                <ScrollArea className='h-[600px] pr-4'>
                  <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                    {events.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value='high'>
                <ScrollArea className='h-[600px] pr-4'>
                  <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                    {highImpactEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value='corporate'>
                <ScrollArea className='h-[600px] pr-4'>
                  <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                    {corporateEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value='government'>
                <ScrollArea className='h-[600px] pr-4'>
                  <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                    {governmentEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
