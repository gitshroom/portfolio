import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ruzzlee Salon — CS Graduate · Quezon City, PH',
  description:
    'CS graduate building secure systems, intelligent tools, and technology that matters. ISC² CC certified. CTF top 14 nationally.',
  openGraph: {
    title: 'Ruzzlee Salon',
    description: 'CS graduate · Cybersecurity · Full-Stack Dev · Quantum Research · Data Science',
    url: 'https://ruzzlee.dev',
    siteName: 'ruzzlee.dev',
    locale: 'en_PH',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
