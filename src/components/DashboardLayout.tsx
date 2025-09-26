'use client'

import { ReactNode } from 'react'

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  // Sidebar and Emergency Panic Button are now provided globally in RootLayout.
  // Keep this component to preserve imports across pages.
  return <>{children}</>
}
