import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: { default: 'GoWorld.Digital — Agência criativa', template: '%s · GoWorld.Digital' },
  description: 'Identidade visual, produção audiovisual, campanhas, websites e comércio digital. Explora o estúdio e prepara o teu plano de ação.',
  icons: { icon: '/assets/g.webp' },
}
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="pt"><head><link rel="stylesheet" href="/gwd.css"/></head><body>{children}</body></html>
}
