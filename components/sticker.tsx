'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface StickerProps {
  src: string
  alt: string
  className?: string
  rotation?: number
}

export function Sticker({ src, alt, className, rotation = 0 }: StickerProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className={cn("absolute transition-transform duration-300 ease-in-out cursor-pointer z-10", className)}
      style={{ transform: `rotate(${isHovered ? rotation + 10 : rotation}deg) scale(${isHovered ? 1.1 : 1})` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative border-2 border-white bg-black p-1 shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
        <Image 
          src={src || "/placeholder.svg"} 
          alt={alt} 
          width={150} 
          height={150} 
          className="object-cover grayscale hover:grayscale-0 transition-all"
        />
        <div className="absolute -top-3 -right-3 bg-neon-pink text-white text-xs font-bold px-2 py-1 rotate-12 border border-black">
          BABAJI
        </div>
      </div>
    </div>
  )
}
