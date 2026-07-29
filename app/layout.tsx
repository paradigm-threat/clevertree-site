import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://clevertree.net'),
  title: 'Ari Asulin | Full Stack Developer',
  description:
    'The personal website and resume of Ari Asulin, a full stack developer with 18+ years of experience.',
  alternates: {
    canonical: 'https://clevertree.net/',
  },
  openGraph: {
    title: 'Ari Asulin | Full Stack Developer',
    description:
      'The personal website and resume of Ari Asulin, a full stack developer with 18+ years of experience.',
    url: 'https://clevertree.net/',
    siteName: 'CleverTree',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
