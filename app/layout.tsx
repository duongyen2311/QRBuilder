import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'QR Builder - Order Management',
  description: 'Create and manage orders with QR code payments',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <main className="container mx-auto p-4 md:p-8">
          {children}
        </main>
      </body>
    </html>
  )
}
