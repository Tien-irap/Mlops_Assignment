import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MLOps Analytics Hub',
  description: 'Advanced model performance monitoring and analytics platform',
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
