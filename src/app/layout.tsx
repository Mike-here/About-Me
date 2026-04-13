import type { Metadata } from 'next'
import { Syne, Space_Mono, DM_Sans } from 'next/font/google'
import './globals.css'
import { ModeProvider } from '@/lib/mode-context'

// ── Fonts ─────────────────────────────────────────────────────
const fontDisplay = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
})

const fontSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600'],
})

const fontMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
})

// ── Metadata ──────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Michael Acheampong | AI/ML Engineer, Software Engineer & Researcher',
  description:
    'Portfolio of Michael Acheampong — Computer Science student at Grambling State University building AI systems, machine learning applications, scalable backend infrastructure, and research-driven software.',
  openGraph: {
    title: 'Michael Acheampong | Portfolio',
    description:
      'AI/ML Engineer, Software Engineer, and Researcher building intelligent systems and scalable software.',
    type: 'website',
    // url: 'https://michaelacheampong.dev',
    // images: [{ url: 'https://michaelacheampong.dev/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    // creator: '@yourhandle',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} font-sans bg-bg-base text-text-primary antialiased`}
      >
        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  )
}