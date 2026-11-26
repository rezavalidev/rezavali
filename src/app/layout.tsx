import {
  Geist,
  Geist_Mono,
  Instrument_Sans,
  Inter,
  Source_Code_Pro,
  Wix_Madefor_Display,
} from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
})

const sourceCodePro = Source_Code_Pro({
  variable: '--font-source-code-pro',
  subsets: ['latin'],
})

const wixMadeforDisplay = Wix_Madefor_Display({
  variable: '--font-wix-madefor-display',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Reza Vali — Telegram Mini Apps & Portfolio Websites',
  description:
    'Portfolio of Reza Vali, a Web3 and Frontend Developer specializing in white-labeled Telegram Mini Apps, TON Connect integrations, and automated community monetization.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full',
        'antialiased',
        geistSans.variable,
        geistMono.variable,
        instrumentSans.variable,
        sourceCodePro.variable,
        wixMadeforDisplay.variable,
        'font-sans',
        inter.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
