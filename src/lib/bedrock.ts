import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from '@aws-sdk/client-bedrock-runtime'
import { useTradingStore } from '@/stores/trading-store'
import type { ApiCallLog } from '@/stores/trading-store'

const client = new BedrockRuntimeClient({
  region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
    sessionToken: import.meta.env.VITE_AWS_SESSION_TOKEN || '',
  },
})

// Cost per token for Claude Opus on Bedrock (approximate)
const INPUT_COST_PER_TOKEN = 0.015 / 1000 // ₹ per token
const OUTPUT_COST_PER_TOKEN = 0.075 / 1000 // ₹ per token

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

export async function chat(
  messages: Message[],
  systemPrompt?: string,
  operation: ApiCallLog['operation'] = 'Analysis'
): Promise<string> {
  const startTime = Date.now()

  const body = JSON.stringify({
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 4096,
    system:
      systemPrompt ||
      'You are an AI bond investment advisor for Stable Bonds. You analyze global events, bond markets, credit ratings, yields, and risks. You provide actionable investment recommendations for corporate bonds, government bonds, and municipal bonds. Be concise and data-driven.',
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  })

  const command = new InvokeModelCommand({
    modelId: 'us.anthropic.claude-sonnet-4-20250514-v1:0',
    contentType: 'application/json',
    accept: 'application/json',
    body: new TextEncoder().encode(body),
  })

  try {
    const response = await client.send(command)
    const latency = Date.now() - startTime
    const result = JSON.parse(new TextDecoder().decode(response.body))
    const text = result.content[0].text

    // Extract token usage from response
    const inputTokens = result.usage?.input_tokens || Math.ceil(body.length / 4)
    const outputTokens = result.usage?.output_tokens || Math.ceil(text.length / 4)
    const cost = inputTokens * INPUT_COST_PER_TOKEN + outputTokens * OUTPUT_COST_PER_TOKEN

    // Log to store
    useTradingStore.getState().addApiCall({
      id: `API-${Date.now()}`,
      timestamp: new Date().toISOString(),
      operation,
      model: 'Claude Sonnet 4',
      inputTokens,
      outputTokens,
      cost: Math.round(cost * 100) / 100,
      latency,
      status: 'success',
    })

    return text
  } catch (err) {
    const latency = Date.now() - startTime

    // Log error to store
    useTradingStore.getState().addApiCall({
      id: `API-${Date.now()}`,
      timestamp: new Date().toISOString(),
      operation,
      model: 'Claude Sonnet 4',
      inputTokens: Math.ceil(body.length / 4),
      outputTokens: 0,
      cost: 0,
      latency,
      status: 'error',
    })

    throw err
  }
}

export async function analyzeGlobalEvents(): Promise<string> {
  return chat(
    [
      {
        role: 'user',
        content:
          'Analyze current global economic events that could impact bond markets. Cover: interest rate decisions, inflation data, geopolitical risks, credit rating changes, and central bank policies. Provide 5-7 key events with their potential impact on corporate and government bonds. Format as JSON array with fields: event, impact, severity (high/medium/low), affectedBondTypes, recommendation.',
      },
    ],
    undefined,
    'Scan'
  )
}

export async function getTradeRecommendation(
  bondName: string,
  bondType: string,
  currentYield: string
): Promise<string> {
  return chat(
    [
      {
        role: 'user',
        content: `Should I buy or sell "${bondName}" (${bondType}, yield: ${currentYield})? Consider current market conditions, credit risk, duration risk, and yield curve. Respond with JSON: { action: "buy"|"sell"|"hold", confidence: 0-100, reasoning: string, expectedReturn: string, riskLevel: "low"|"medium"|"high" }`,
      },
    ],
    undefined,
    'Trade'
  )
}
