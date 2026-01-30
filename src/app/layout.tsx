import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'
import { MainWrapper } from '@/components/MainWrapper'

export const metadata: Metadata = {
  title: 'AFH Permit & Design Automation Consultant Curriculum',
  description: 'WABO-ready AFH permit, Design Agent, Moltbot, and Initial Inspection preparation.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased">
        <Nav />
        <MainWrapper>{children}</MainWrapper>
      </body>
    </html>
  )
}
