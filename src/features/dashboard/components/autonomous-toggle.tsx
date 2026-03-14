import { useState } from 'react'
import { Bot, ShieldAlert } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { useTradingStore } from '@/stores/trading-store'

export function AutonomousToggle() {
  const { autonomousMode, setAutonomousMode } = useTradingStore()
  const [showConfirm, setShowConfirm] = useState(false)

  const handleToggle = (checked: boolean) => {
    if (checked) {
      setShowConfirm(true)
    } else {
      setAutonomousMode(false)
    }
  }

  return (
    <>
      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <div className='space-y-1'>
            <CardTitle className='text-sm font-medium flex items-center gap-2'>
              <Bot className='h-4 w-4' />
              Autonomous Trading
            </CardTitle>
            <CardDescription className='text-xs'>
              AI agent executes trades based on market analysis
            </CardDescription>
          </div>
          <div className='flex items-center gap-2'>
            <Badge variant={autonomousMode ? 'default' : 'secondary'}>
              {autonomousMode ? 'Active' : 'Inactive'}
            </Badge>
            <Switch
              checked={autonomousMode}
              onCheckedChange={handleToggle}
            />
          </div>
        </CardHeader>
        <CardContent>
          {autonomousMode && (
            <p className='text-xs text-muted-foreground'>
              Claude AI is actively monitoring markets and executing
              trades on your behalf.
            </p>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className='flex items-center gap-2'>
              <ShieldAlert className='h-5 w-5 text-destructive' />
              Enable Autonomous Trading?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will allow the AI agent powered by Claude to
              automatically buy and sell bonds based on market analysis
              and global events. The agent will use Pine Labs payment
              gateway to execute transactions. You can disable this at
              any time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setAutonomousMode(true)
                setShowConfirm(false)
              }}
            >
              Enable Autonomous Trading
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
