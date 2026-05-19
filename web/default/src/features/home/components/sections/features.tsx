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
import {
  Code,
  DollarSign,
  Gauge,
  Globe,
  HeartHandshake,
  Shield,
  Users,
  Zap,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface FeaturesProps {
  className?: string
}

export function Features(_props: FeaturesProps) {
  const { t } = useTranslation()

  const primaryFeatures = [
    {
      title: t('Lightning Fast'),
      desc: t(
        'Optimized network architecture ensures millisecond response times'
      ),
      icon: Zap,
      value: '142 ms',
      meta: t('median route latency'),
    },
    {
      title: t('Secure & Reliable'),
      desc: t(
        'Enterprise-grade security with comprehensive permission management'
      ),
      icon: Shield,
      value: '99.9%',
      meta: t('gateway availability target'),
    },
    {
      title: t('Global Coverage'),
      desc: t('Multi-region deployment for stable global access'),
      icon: Globe,
      value: '50+',
      meta: t('upstream services integrated'),
    },
    {
      title: t('Developer Friendly'),
      desc: t('Compatible API routes for common AI application workflows'),
      icon: Code,
      value: '/v1',
      meta: t('compatible API routes'),
    },
  ]

  const secondaryFeatures = [
    {
      icon: Gauge,
      title: t('High Performance'),
      desc: t('Support for high concurrency with automatic load balancing'),
    },
    {
      icon: DollarSign,
      title: t('Transparent Billing'),
      desc: t('Pay-as-you-go with real-time usage monitoring'),
    },
    {
      icon: Users,
      title: t('Team Collaboration'),
      desc: t('Multi-user management with flexible permission allocation'),
    },
    {
      icon: HeartHandshake,
      title: t('Open Source'),
      desc: t('Community driven, self-hosted, and extensible'),
    },
  ]

  return (
    <section className='px-6 py-24 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <div className='grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16'>
          <div>
            <p className='text-muted-foreground mb-4 text-sm font-medium'>
              {t('Core Features')}
            </p>
            <h2 className='text-4xl leading-tight font-semibold tracking-tight text-balance md:text-6xl'>
              {t('Built for developers, designed for scale')}
            </h2>
            <p className='text-muted-foreground mt-6 max-w-md text-lg leading-8 text-pretty'>
              {t(
                'A precise management surface for routing, billing, permissions, and observability across your AI providers.'
              )}
            </p>
          </div>

          <div className='bg-border grid gap-px overflow-hidden rounded-lg border sm:grid-cols-2'>
            {primaryFeatures.map((feature) => {
              const Icon = feature.icon
              return (
                <article key={feature.title} className='bg-white p-6 md:p-7'>
                  <div className='mb-8 flex items-center justify-between'>
                    <Icon
                      className='text-muted-foreground size-5'
                      strokeWidth={1.7}
                    />
                    <span className='text-2xl font-semibold tracking-tight tabular-nums'>
                      {feature.value}
                    </span>
                  </div>
                  <h3 className='text-lg font-semibold tracking-tight'>
                    {feature.title}
                  </h3>
                  <p className='text-muted-foreground mt-2 text-sm leading-6 text-pretty'>
                    {feature.desc}
                  </p>
                  <p className='text-muted-foreground/70 mt-5 text-xs font-medium'>
                    {feature.meta}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        <div className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {secondaryFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.title}
                className='border-border/80 rounded-lg border bg-white/72 p-5 shadow-[0_16px_44px_-38px_rgb(15_23_42_/_0.45)] backdrop-blur-xl'
              >
                <Icon
                  className='text-muted-foreground mb-5 size-5'
                  strokeWidth={1.7}
                />
                <h3 className='font-semibold tracking-tight'>
                  {feature.title}
                </h3>
                <p className='text-muted-foreground mt-2 text-sm leading-6 text-pretty'>
                  {feature.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
