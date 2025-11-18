import React from 'react'

export function ChaosGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:p-8 relative min-h-screen">
      {children}
    </div>
  )
}
