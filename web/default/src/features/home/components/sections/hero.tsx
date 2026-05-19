/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { ArrowRight, Gauge, KeyRound, Route, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { HeroTerminalDemo } from '../hero-terminal-demo'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

const CAPABILITY_ICONS = [Route, ShieldCheck, Gauge, KeyRound] as const

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const capabilities = [
    t('Unified routing'),
    t('Access control'),
    t('Usage analytics'),
    t('Key management'),
  ]

  return (
    <section className='relative overflow-hidden px-6 pt-28 pb-16 md:pt-36 md:pb-20'>
      <div
        aria-hidden
        className='via-border pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent'
      />

      <div className='mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,1fr)] lg:gap-16'>
        <div className='max-w-2xl'>
          <p className='text-muted-foreground mb-5 text-sm font-medium tracking-wide'>
            {t('Unified API Gateway for AI Teams')}
          </p>
          <h1 className='max-w-4xl text-5xl leading-[1.04] font-semibold tracking-tight text-pretty md:text-7xl'>
            {t('One clean control plane for every model.')}
          </h1>
          <p className='text-muted-foreground mt-6 max-w-xl text-lg leading-8 text-pretty md:text-xl'>
            {t(
              'Power AI applications, manage digital assets, connect the Future'
            )}
          </p>

          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            {props.isAuthenticated ? (
              <Button
                size='lg'
                className='h-11 px-5'
                render={<Link to='/dashboard' />}
              >
                {t('Go to Dashboard')}
                <ArrowRight className='size-4' />
              </Button>
            ) : (
              <>
                <Button
                  size='lg'
                  className='h-11 px-5'
                  render={<Link to='/sign-up' />}
                >
                  {t('Get Started')}
                  <ArrowRight className='size-4' />
                </Button>
                <Button
                  size='lg'
                  variant='outline'
                  className='h-11 px-5'
                  render={<Link to='/pricing' />}
                >
                  {t('View Pricing')}
                </Button>
              </>
            )}
          </div>

          <div className='mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4'>
            {capabilities.map((label, index) => {
              const Icon = CAPABILITY_ICONS[index]
              return (
                <div
                  key={label}
                  className='border-border/80 flex min-h-24 flex-col justify-between rounded-lg border bg-white/72 p-3 shadow-[0_16px_40px_-36px_rgb(15_23_42_/_0.5)] backdrop-blur-xl'
                >
                  <Icon
                    className='text-muted-foreground size-4'
                    strokeWidth={1.8}
                  />
                  <span className='text-sm leading-snug font-medium text-pretty'>
                    {label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className='relative min-w-0'>
          <div
            aria-hidden
            className='absolute -inset-x-8 top-1/2 -z-10 h-40 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,oklch(0.92_0.035_248)_0%,transparent_68%)] blur-3xl'
          />
          <HeroTerminalDemo />
        </div>
      </div>
    </section>
  )
}
