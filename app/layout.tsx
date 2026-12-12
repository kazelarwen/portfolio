import type { Metadata } from 'next'
import { Inter, Pixelify_Sans, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' })
const pixel = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixel', display: 'swap' })
const title = 'Kazel Tuazon | Portfolio Quest'
const description = 'Explore the design, front-end development, and leadership work of Kazel Tuazon, a Computer Science student at Cavite State University.'
const siteUrl = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined)

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl || 'http://localhost:3000'),
  ...(siteUrl && { alternates: { canonical: '/' } }),
  openGraph: { title, description, type: 'website', ...(siteUrl && { url: '/' }) },
  twitter: { card: 'summary_large_image', title, description },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={inter.variable + ' ' + space.variable + ' ' + pixel.variable}>
    <body>{children}</body>
  </html>
}
