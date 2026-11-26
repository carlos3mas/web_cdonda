import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Campus de Navidad 2026 | CD Onda',
  description:
    'Inscríbete en el Campus de Navidad 2026 del CD Onda. Días 23, 24, 28, 29, 30 y 31 de diciembre, y 4 y 5 de enero.',
}

export default function CampusLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

