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
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

interface CTAProps {
  className?: string
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps) {
  const { t } = useTranslation()

  if (props.isAuthenticated) {
    return null
  }

  return (
    <section className='px-6 pb-24 md:pb-32'>
      <div className='mx-auto max-w-6xl rounded-lg border bg-white px-6 py-14 text-center shadow-[0_28px_80px_-58px_rgb(15_23_42_/_0.5)] md:px-10 md:py-20'>
        <h2 className='mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl'>
          {t('Ready to simplify your AI integration?')}
        </h2>
        <p className='text-muted-foreground mx-auto mt-5 max-w-xl text-lg leading-8 text-pretty'>
          {t(
            'Deploy your own gateway and start routing requests through your configured upstream services.'
          )}
        </p>
        <div className='mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row'>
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
        </div>
      </div>
    </section>
  )
}
