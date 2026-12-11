import type { Metadata } from 'next'
import { Nunito, Raleway } from 'next/font/google'
import type { ReactNode } from 'react'
import './globals.css'

const nunito = Nunito({ subsets: ['latin'], variable: '--type-nunito' })
const raleway = Raleway({ subsets: ['latin'], variable: '--type-raleway' })
const title = 'Kazel Tuazon — Portfolio'
const description = 'Designing with purpose. Developing with precision. Explore Kazel Tuazon’s projects and work in development and design.'
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? 'https://' + productionHost : 'http://localhost:3000'),
  title,
  description,
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={nunito.variable + ' ' + raleway.variable}>
      <body>{children}</body>
    </html>
  )
}