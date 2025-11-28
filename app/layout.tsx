import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Creative Director's Room",
  description: 'An immersive 3D creative workspace',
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
