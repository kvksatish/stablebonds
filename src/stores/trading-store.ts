import { create } from 'zustand'

export type TradeAction = 'buy' | 'sell' | 'hold'
export type Severity = 'high' | 'medium' | 'low'

export interface AgentTrade {
  id: string
  bondName: string
  bondType: 'Corporate' | 'Government' | 'Municipal'
  action: TradeAction
  amount: string
  price: string
  yield: string
  rating: string
  timestamp: string
  expectedReturn: string
  status: 'executed' | 'pending' | 'failed'
  reasoning: string
}

export interface GlobalEvent {
  id: string
  event: string
  impact: string
  severity: Severity
  affectedBondTypes: string[]
  recommendation: string
  timestamp: string
}

export interface ApiCallLog {
  id: string
  timestamp: string
  operation: 'Analysis' | 'Trade' | 'Scan' | 'Report'
  model: string
  inputTokens: number
  outputTokens: number
  cost: number
  latency: number
  status: 'success' | 'error'
}

interface TradingState {
  autonomousMode: boolean
  setAutonomousMode: (enabled: boolean) => void
  trades: AgentTrade[]
  addTrade: (trade: AgentTrade) => void
  events: GlobalEvent[]
  setEvents: (events: GlobalEvent[]) => void
  addEvent: (event: GlobalEvent) => void
  portfolioValue: number
  totalReturn: number
  totalReturnPercent: number
  // Consumption tracking
  totalInputTokens: number
  totalOutputTokens: number
  totalApiCost: number
  walletBalance: number
  apiCallLogs: ApiCallLog[]
  addApiCall: (log: ApiCallLog) => void
}

// Mock initial trades
const mockTrades: AgentTrade[] = [
  {
    id: 'T001',
    bondName: 'US Treasury 10Y',
    bondType: 'Government',
    action: 'buy',
    amount: '₹50,00,000',
    price: '₹98.75',
    yield: '4.25%',
    rating: 'AAA',
    timestamp: '2026-03-14T09:30:00Z',
    expectedReturn: '+2.8%',
    status: 'executed',
    reasoning:
      'Fed signaled rate pause; Treasury yields attractive at current levels',
  },
  {
    id: 'T002',
    bondName: 'Apple Corp 2030',
    bondType: 'Corporate',
    action: 'buy',
    amount: '₹25,00,000',
    price: '₹101.20',
    yield: '3.85%',
    rating: 'AA+',
    timestamp: '2026-03-14T10:15:00Z',
    expectedReturn: '+3.2%',
    status: 'executed',
    reasoning:
      'Strong earnings report; credit spread tightening expected',
  },
  {
    id: 'T003',
    bondName: 'Tesla Corp 2028',
    bondType: 'Corporate',
    action: 'sell',
    amount: '₹15,00,000',
    price: '₹95.40',
    yield: '6.10%',
    rating: 'BBB',
    timestamp: '2026-03-14T11:00:00Z',
    expectedReturn: '-1.5%',
    status: 'executed',
    reasoning:
      'Credit downgrade risk; reducing exposure to high-yield corporate',
  },
  {
    id: 'T004',
    bondName: 'NYC Municipal 2032',
    bondType: 'Municipal',
    action: 'buy',
    amount: '₹30,00,000',
    price: '₹99.50',
    yield: '3.10%',
    rating: 'AA',
    timestamp: '2026-03-13T14:30:00Z',
    expectedReturn: '+2.1%',
    status: 'executed',
    reasoning:
      'Tax-exempt yield attractive; stable municipal credit outlook',
  },
  {
    id: 'T005',
    bondName: 'JP Morgan Senior 2029',
    bondType: 'Corporate',
    action: 'buy',
    amount: '₹20,00,000',
    price: '₹100.80',
    yield: '4.50%',
    rating: 'A+',
    timestamp: '2026-03-13T16:00:00Z',
    expectedReturn: '+2.5%',
    status: 'executed',
    reasoning:
      'Banking sector resilient; attractive risk-adjusted yield',
  },
  {
    id: 'T006',
    bondName: 'German Bund 2032',
    bondType: 'Government',
    action: 'sell',
    amount: '₹35,00,000',
    price: '₹97.20',
    yield: '2.80%',
    rating: 'AAA',
    timestamp: '2026-03-12T08:45:00Z',
    expectedReturn: '-0.8%',
    status: 'executed',
    reasoning:
      'ECB hawkish signals; rotating from EU sovereign to US treasury',
  },
]

const mockEvents: GlobalEvent[] = [
  {
    id: 'E001',
    event: 'Federal Reserve holds rates steady at 4.25%-4.50%',
    impact: 'Positive for existing bond holders; yields stabilize',
    severity: 'high',
    affectedBondTypes: ['Government', 'Corporate'],
    recommendation: 'Increase allocation to long-duration treasuries',
    timestamp: '2026-03-14T14:00:00Z',
  },
  {
    id: 'E002',
    event: 'US CPI comes in at 2.4% YoY, below expectations',
    impact: 'Rate cut probability increases; bond prices may rally',
    severity: 'high',
    affectedBondTypes: ['Government', 'Corporate', 'Municipal'],
    recommendation:
      'Buy investment-grade corporate bonds on spread tightening',
    timestamp: '2026-03-14T08:30:00Z',
  },
  {
    id: 'E003',
    event: "Moody's upgrades India sovereign rating to Baa1",
    impact: 'Emerging market bond demand increases',
    severity: 'medium',
    affectedBondTypes: ['Government'],
    recommendation: 'Consider EM bond allocation for diversification',
    timestamp: '2026-03-13T12:00:00Z',
  },
  {
    id: 'E004',
    event: 'Oil prices surge 8% on Middle East tensions',
    impact: 'Inflation expectations rise; pressure on bond yields',
    severity: 'medium',
    affectedBondTypes: ['Government', 'Corporate'],
    recommendation: 'Reduce duration exposure; favor short-term bonds',
    timestamp: '2026-03-13T09:00:00Z',
  },
  {
    id: 'E005',
    event: 'Tesla credit rating downgraded to BBB- by S&P',
    impact: 'High-yield corporate spreads widen',
    severity: 'high',
    affectedBondTypes: ['Corporate'],
    recommendation:
      'Sell Tesla bonds; avoid BBB- corporates near downgrade threshold',
    timestamp: '2026-03-12T16:00:00Z',
  },
]

export const useTradingStore = create<TradingState>()((set) => ({
  autonomousMode: false,
  setAutonomousMode: (enabled) => set({ autonomousMode: enabled }),
  trades: mockTrades,
  addTrade: (trade) =>
    set((state) => ({ trades: [trade, ...state.trades] })),
  events: mockEvents,
  setEvents: (events) => set({ events }),
  addEvent: (event) =>
    set((state) => ({ events: [event, ...state.events] })),
  portfolioValue: 2450000,
  totalReturn: 78500,
  totalReturnPercent: 3.3,
  // Consumption
  totalInputTokens: 0,
  totalOutputTokens: 0,
  totalApiCost: 0,
  walletBalance: 50000,
  apiCallLogs: [],
  addApiCall: (log) =>
    set((state) => ({
      apiCallLogs: [log, ...state.apiCallLogs],
      totalInputTokens: state.totalInputTokens + log.inputTokens,
      totalOutputTokens: state.totalOutputTokens + log.outputTokens,
      totalApiCost: state.totalApiCost + log.cost,
      walletBalance: state.walletBalance - log.cost,
    })),
}))
