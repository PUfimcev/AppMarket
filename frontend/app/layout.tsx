import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import PageTransition from '@/components/layout/PageTransition'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

/** Origin for category icons (presigned R2 URLs). Preconnect shaves TLS setup before first image. */
const mediaHostname = process.env.NEXT_IMAGE_HOSTNAME?.trim()
const mediaOrigin = mediaHostname ? `https://${mediaHostname}` : null

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {mediaOrigin && (
          <>
            <link rel="dns-prefetch" href={mediaOrigin} />
            <link rel="preconnect" href={mediaOrigin} crossOrigin="anonymous" />
          </>
        )}
      </head>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
          <Header />
          <PageTransition>{children}</PageTransition>
          <Toaster
            position='top-right'
            richColors
            closeButton
            expand
            duration={5000}
          />
      </body>
    </html>
  )
}
