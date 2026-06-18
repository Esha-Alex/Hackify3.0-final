import { Rajdhani } from 'next/font/google'
import SharedNav from './components/SharedNav'
import './globals.css'

const rajdhani = Rajdhani({
  variable: '--font-rajdhani',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata = {
  title: 'Hackify 3.O — Hack To Defy',
  description:
    'A 36-hour national level war-tech hackathon to predict, protect & rebuild. Presented by IEDC MACE.',
}

export const viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0c08',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${rajdhani.variable} bg-background`}>
      <body className="font-sans antialiased">
        <SharedNav />
        {children}
      </body>
    </html>
  )
}
