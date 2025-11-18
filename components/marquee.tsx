import React from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  text: string
  className?: string
  reverse?: boolean
  repeat?: number
}

export function Marquee({ text, className, reverse = false, repeat = 20 }: MarqueeProps) {
  return (
    <div className="relative flex overflow-hidden w-full bg-neon-green text-black py-2 border-y-2 border-black">
      <div className={cn("flex whitespace-nowrap", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
        {Array.from({ length: repeat }).map((_, i) => (
          <span key={i} className={cn("mx-4 text-4xl font-black uppercase tracking-tighter", className)}>
            {text}
          </span>
        ))}
      </div>
      <div className={cn("absolute top-0 flex whitespace-nowrap", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
        {Array.from({ length: repeat }).map((_, i) => (
          <span key={i} className={cn("mx-4 text-4xl font-black uppercase tracking-tighter", className)}>
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
