import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function RecentSales() {
  return (
    <div className='space-y-8'>
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/01.png' alt='Avatar' />
          <AvatarFallback>UT</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>US Treasury 10Y</p>
            <p className='text-sm text-muted-foreground'>
              Maturity: 2034 | Yield: 4.25%
            </p>
          </div>
          <div className='font-medium'>+₹1,999.00</div>
        </div>
      </div>
      <div className='flex items-center gap-4'>
        <Avatar className='flex h-9 w-9 items-center justify-center space-y-0 border'>
          <AvatarImage src='/avatars/02.png' alt='Avatar' />
          <AvatarFallback>AC</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>Apple Corp Bond 2030</p>
            <p className='text-sm text-muted-foreground'>
              Maturity: 2030 | Yield: 3.85%
            </p>
          </div>
          <div className='font-medium'>+₹39.00</div>
        </div>
      </div>
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/03.png' alt='Avatar' />
          <AvatarFallback>MS</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>MSFT Senior Note 2028</p>
            <p className='text-sm text-muted-foreground'>
              Maturity: 2028 | Yield: 3.62%
            </p>
          </div>
          <div className='font-medium'>+₹299.00</div>
        </div>
      </div>

      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/04.png' alt='Avatar' />
          <AvatarFallback>GB</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>German Bund 2032</p>
            <p className='text-sm text-muted-foreground'>
              Maturity: 2032 | Yield: 2.45%
            </p>
          </div>
          <div className='font-medium'>+₹99.00</div>
        </div>
      </div>

      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/05.png' alt='Avatar' />
          <AvatarFallback>JG</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>JPM Green Bond 2029</p>
            <p className='text-sm text-muted-foreground'>
              Maturity: 2029 | Yield: 4.10%
            </p>
          </div>
          <div className='font-medium'>+₹39.00</div>
        </div>
      </div>
    </div>
  )
}
