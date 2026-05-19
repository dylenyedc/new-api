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
import { useTranslation } from 'react-i18next'

export function Stats() {
  const { t } = useTranslation()

  const stats = [
    ['50+', t('upstream services integrated')],
    ['100+', t('model billing support')],
    ['50+', t('compatible API routes')],
    ['10+', t('scheduling controls')],
  ] as const

  return (
    <section className='border-border/70 border-y bg-white/58 px-6 backdrop-blur-xl'>
      <div className='divide-border/70 mx-auto grid max-w-6xl grid-cols-2 divide-x-0 divide-y py-3 sm:grid-cols-4 sm:divide-x sm:divide-y-0'>
        {stats.map(([value, label]) => (
          <div key={label} className='px-4 py-6 text-center'>
            <div className='text-3xl font-semibold tracking-tight tabular-nums md:text-4xl'>
              {value}
            </div>
            <div className='text-muted-foreground mt-2 text-xs font-medium tracking-wide'>
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
