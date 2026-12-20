import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Contact } from '@/components/site/contact'
import { MapSection } from '@/components/site/map-section'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Narendar Home Tuitions Patancheruvu on WhatsApp or send a parent enquiry.'
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with us"
        description="Reach out on WhatsApp and we’ll match your child with the right tutor."
        breadcrumbItems={[{ label: 'Contact Us' }]}
      />
      <Contact />
      <MapSection />
    </PageShell>
  )
}
