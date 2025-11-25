import type { ReactNode } from 'react'
import { Sidebar } from '../navigation/Sidebar'
import { BottomNav } from '../navigation/BottomNav'
import { SunDustOverlay } from './SunDustOverlay'

type AppLayoutProps = {
  children: ReactNode
  onGiveProps: () => void
}

export function AppLayout({ children, onGiveProps }: AppLayoutProps) {
  return (
    <div className="relative min-h-screen bg-[#f7f4ed] text-ink selection:bg-moss-200 selection:text-moss-900">
      <SunDustOverlay />
      {/* Ambient backgrounds */}
      <div className="fixed inset-0 grid-ambient pointer-events-none opacity-60" aria-hidden />
      <div className="fixed -left-24 top-10 h-96 w-96 rounded-full bg-moss-200/20 blur-[100px]" aria-hidden />
      <div className="fixed -right-24 top-32 h-96 w-96 rounded-full bg-dusk-200/20 blur-[100px]" aria-hidden />
      
      {/* Navigation */}
      <Sidebar onGiveProps={onGiveProps} />
      
      <main className="relative min-h-screen pb-28 pl-0 pt-6 transition-[padding] duration-300 md:pl-72 md:pr-8 md:pt-8">
        <div className="mx-auto max-w-6xl">
          {children}
        </div>
      </main>
      
      <BottomNav onGiveProps={onGiveProps} />
    </div>
  )
}
