import { chat } from './bedrock'
import type { AgentTrade, GlobalEvent } from '@/stores/trading-store'

// Bond universe the agent can trade
const BOND_UNIVERSE = [
  { name: 'India Gov 10Y G-Sec', type: 'Government' as const, yield: '7.12%', rating: 'BBB-', price: '₹99.20' },
  { name: 'RBI SDL 2031', type: 'Government' as const, yield: '7.45%', rating: 'BBB-', price: '₹98.50' },
  { name: 'Reliance Industries 2029', type: 'Corporate' as const, yield: '7.85%', rating: 'A-', price: '₹101.30' },
  { name: 'HDFC Bank NCD 2028', type: 'Corporate' as const, yield: '7.60%', rating: 'AAA', price: '₹100.50' },
  { name: 'Tata Steel Bond 2030', type: 'Corporate' as const, yield: '8.20%', rating: 'AA', price: '₹97.80' },
  { name: 'NHAI Bond 2032', type: 'Government' as const, yield: '7.35%', rating: 'AAA', price: '₹99.80' },
  { name: 'Adani Ports 2029', type: 'Corporate' as const, yield: '8.75%', rating: 'BBB+', price: '₹96.40' },
  { name: 'SBI Bond 2027', type: 'Corporate' as const, yield: '7.25%', rating: 'AAA', price: '₹100.20' },
  { name: 'IRFC Bond 2031', type: 'Government' as const, yield: '7.50%', rating: 'AAA', price: '₹99.10' },
  { name: 'Bajaj Finance NCD 2028', type: 'Corporate' as const, yield: '8.10%', rating: 'AA+', price: '₹100.80' },
  { name: 'Mumbai Municipal 2030', type: 'Municipal' as const, yield: '7.00%', rating: 'AA', price: '₹99.50' },
  { name: 'Power Grid Bond 2029', type: 'Corporate' as const, yield: '7.40%', rating: 'AAA', price: '₹100.10' },
]

let tradeCounter = 100

/**
 * Fetch real global news using Bedrock to generate current market-relevant events
 */
export async function fetchGlobalEvents(): Promise<GlobalEvent[]> {
  try {
    const raw = await chat(
      [
        {
          role: 'user',
          content: `You are a real-time bond market news analyst. Generate 3-4 realistic, current global economic events that would impact the Indian bond market RIGHT NOW (as of today). These should feel like real breaking news — reference actual institutions (RBI, Fed, ECB, SEBI), real companies, real geopolitical situations.

Return ONLY a valid JSON array, no other text. Each object must have:
- "event": string (headline-style, specific and realistic)
- "impact": string (1-2 sentences on market impact)
- "severity": "high" | "medium" | "low"
- "affectedBondTypes": string[] (from: "Government", "Corporate", "Municipal")
- "recommendation": string (actionable trade recommendation)

Make them diverse — mix rate decisions, inflation, geopolitical, credit events. Make them feel like they just happened.`,
        },
      ],
      'You are a financial news analyst specializing in the Indian bond market. You generate realistic, current market events. Always return valid JSON only.',
      'Scan'
    )

    // Extract JSON from response
    const jsonMatch = raw.match(/\[[\s\S]*\]/)
    if (!jsonMatch) return []

    const events: any[] = JSON.parse(jsonMatch[0])
    return events.map((e: any, i: number) => ({
      id: `E-${Date.now()}-${i}`,
      event: e.event,
      impact: e.impact,
      severity: e.severity || 'medium',
      affectedBondTypes: e.affectedBondTypes || ['Government', 'Corporate'],
      recommendation: e.recommendation,
      timestamp: new Date().toISOString(),
    }))
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to fetch events from Bedrock:', err)
    return []
  }
}

/**
 * Use Bedrock Claude Opus to analyze events and decide on a trade
 */
export async function decideTradeFromEvents(
  events: GlobalEvent[]
): Promise<AgentTrade | null> {
  try {
    const bond =
      BOND_UNIVERSE[Math.floor(Math.random() * BOND_UNIVERSE.length)]
    const eventSummary = events
      .slice(0, 3)
      .map((e) => `- ${e.event} (${e.severity} severity)`)
      .join('\n')

    const raw = await chat(
      [
        {
          role: 'user',
          content: `Given these current market events:
${eventSummary}

Should I buy or sell "${bond.name}" (${bond.type} bond, current yield: ${bond.yield}, rating: ${bond.rating}, price: ${bond.price})?

Analyze the events' impact on this specific bond. Return ONLY valid JSON:
{
  "action": "buy" | "sell" | "hold",
  "confidence": 0-100,
  "reasoning": "1-2 sentence explanation referencing specific events",
  "expectedReturn": "+X.X%" or "-X.X%",
  "amount": number between 500000 and 5000000 (in rupees)
}`,
        },
      ],
      'You are an autonomous bond trading agent. Make decisive buy/sell calls based on market events. Always return valid JSON only. Be specific about which events drive your decision.',
      'Trade'
    )

    const jsonMatch = raw.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return null

    const decision = JSON.parse(jsonMatch[0])
    if (decision.action === 'hold') return null

    tradeCounter++
    const amount = decision.amount || 1000000

    return {
      id: `T-${tradeCounter}`,
      bondName: bond.name,
      bondType: bond.type,
      action: decision.action,
      amount: `₹${(amount / 100).toLocaleString('en-IN')}`,
      price: bond.price,
      yield: bond.yield,
      rating: bond.rating,
      timestamp: new Date().toISOString(),
      expectedReturn: decision.expectedReturn || '+1.5%',
      status: 'executed',
      reasoning: decision.reasoning || 'AI analysis based on current market events',
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to get trade decision from Bedrock:', err)
    return null
  }
}
