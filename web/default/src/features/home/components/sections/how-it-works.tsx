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
import { BarChart3, Settings, Zap } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export function HowItWorks() {
  const { t } = useTranslation()

  const steps = [
    {
      title: t('Configure'),
      desc: t(
        'Add your API keys, set up channels and configure access permissions'
      ),
      icon: Settings,
    },
    {
      title: t('Connect'),
      desc: t(
        'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
      ),
      icon: Zap,
    },
    {
      title: t('Monitor'),
      desc: t('Track usage, costs and performance with real-time analytics'),
      icon: BarChart3,
    },
  ]

  return (
    <section className='px-6 py-24 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <div className='mx-auto max-w-2xl text-center'>
          <p className='text-muted-foreground mb-4 text-sm font-medium'>
            {t('How It Works')}
          </p>
          <h2 className='text-4xl font-semibold tracking-tight text-balance md:text-5xl'>
            {t('Three steps to get started')}
          </h2>
        </div>

        <div className='bg-border mt-14 grid gap-px overflow-hidden rounded-lg border md:grid-cols-3'>
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.title} className='bg-white p-7 md:p-8'>
                <div className='text-muted-foreground mb-8 flex items-center justify-between text-sm font-medium'>
                  <span className='tabular-nums'>0{index + 1}</span>
                  <Icon className='size-5' strokeWidth={1.7} />
                </div>
                <h3 className='text-xl font-semibold tracking-tight'>
                  {step.title}
                </h3>
                <p className='text-muted-foreground mt-3 leading-7 text-pretty'>
                  {step.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
