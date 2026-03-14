import { useEffect, useRef, useCallback } from 'react'
import { toast } from 'sonner'
import { useTradingStore } from '@/stores/trading-store'
import { fetchGlobalEvents, decideTradeFromEvents } from '@/lib/autonomous-agent'

const EVENT_SCAN_INTERVAL = 60_000 // Scan for events every 60 seconds
const TRADE_DECISION_INTERVAL = 90_000 // Make trade decisions every 90 seconds

export function useAutonomousAgent() {
  const {
    autonomousMode,
    addEvent,
    addTrade,
    events,
  } = useTradingStore()

  const eventTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const tradeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isRunningRef = useRef(false)

  const scanForEvents = useCallback(async () => {
    if (isRunningRef.current) return
    isRunningRef.current = true

    try {
      toast.info('🔍 Agent scanning global markets...', { duration: 3000 })
      const newEvents = await fetchGlobalEvents()

      if (newEvents.length > 0) {
        newEvents.forEach((event) => addEvent(event))
        toast.success(
          `📰 Found ${newEvents.length} new market events`,
          { duration: 4000 }
        )
      }
    } catch {
      toast.error('Agent failed to scan markets')
    } finally {
      isRunningRef.current = false
    }
  }, [addEvent])

  const makeTradeDecision = useCallback(async () => {
    const currentEvents = useTradingStore.getState().events
    if (currentEvents.length === 0) return

    try {
      toast.info('🤖 Agent analyzing bonds for trade...', { duration: 3000 })
      const trade = await decideTradeFromEvents(currentEvents)

      if (trade) {
        addTrade(trade)
        const emoji = trade.action === 'buy' ? '🟢' : '🔴'
        toast.success(
          `${emoji} Agent ${trade.action.toUpperCase()}: ${trade.bondName} @ ${trade.amount}`,
          {
            description: trade.reasoning,
            duration: 6000,
          }
        )
      } else {
        toast.info('Agent decided to hold — no trade executed', {
          duration: 3000,
        })
      }
    } catch {
      toast.error('Agent failed to execute trade decision')
    }
  }, [addTrade])

  useEffect(() => {
    if (autonomousMode) {
      toast.success('🚀 Autonomous agent activated', {
        description: 'Scanning markets and making trade decisions',
        duration: 5000,
      })

      // Run immediately on activation
      scanForEvents()

      // Then schedule on intervals
      eventTimerRef.current = setInterval(scanForEvents, EVENT_SCAN_INTERVAL)

      // Start trade decisions after first event scan completes (15s delay)
      const tradeStartDelay = setTimeout(() => {
        makeTradeDecision()
        tradeTimerRef.current = setInterval(
          makeTradeDecision,
          TRADE_DECISION_INTERVAL
        )
      }, 15_000)

      return () => {
        clearTimeout(tradeStartDelay)
        if (eventTimerRef.current) clearInterval(eventTimerRef.current)
        if (tradeTimerRef.current) clearInterval(tradeTimerRef.current)
      }
    } else {
      // Clean up when disabled
      if (eventTimerRef.current) {
        clearInterval(eventTimerRef.current)
        eventTimerRef.current = null
      }
      if (tradeTimerRef.current) {
        clearInterval(tradeTimerRef.current)
        tradeTimerRef.current = null
      }
    }
  }, [autonomousMode, scanForEvents, makeTradeDecision])

  return { autonomousMode, events }
}
