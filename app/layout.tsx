import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { portfolio } from '@/src/data/portfolio'
import { LanguageProvider } from '@/src/context/LanguageContext'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })
const metadataContent = portfolio.en.metadata
export const metadata: Metadata = { title: metadataContent.title, description: metadataContent.description, openGraph: { title: metadataContent.title, description: metadataContent.description, type: 'website' }, twitter: { card: 'summary_large_image', title: metadataContent.title, description: metadataContent.description } }
export const viewport: Viewport = { themeColor: '#07080b', colorScheme: 'dark' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className="bg-background"><body className={`${jakarta.variable} ${jetbrains.variable} font-sans antialiased`}><LanguageProvider>{children}</LanguageProvider></body></html> }
