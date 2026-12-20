'use client'

import { usePathname } from 'next/navigation'
import { WhatsAppMark } from '@/components/site/whatsapp-mark'
import { WHATSAPP } from '@/lib/site'

const FORM_ROUTES = new Set(['/contact', '/join-parent', '/join-tutor'])

export function FloatingActions() {
  const pathname = usePathname()

  if (pathname && FORM_ROUTES.has(pathname)) return null

  return (
    <div className="fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full border-2 border-brand-foreground bg-whatsapp text-brand-foreground shadow-lg shadow-brand/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40"
      >
        <WhatsAppMark className="size-8" />
      </a>
    </div>
  )
}
