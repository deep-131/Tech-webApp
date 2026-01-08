'use client'

import { cn } from '@/lib/utils'

interface BorderBeamProps {
  className?: string
  size?: number
  duration?: number
  borderWidth?: number
  anchor?: number
  colorFrom?: string
  colorTo?: string
  delay?: number
}

export function BorderBeam({
  className,
  size = 200,
  duration = 15,
  anchor = 90,
  borderWidth = 1.5,
  colorFrom = '#a855f7',
  colorTo = '#8b5cf6',
  delay = 0,
}: BorderBeamProps) {
  return (
    <div
      style={
        {
          '--size': size,
          '--duration': duration,
          '--anchor': anchor,
          '--border-width': borderWidth,
          '--color-from': colorFrom,
          '--color-to': colorTo,
          '--delay': `-${delay}s`,
        } as React.CSSProperties
      }
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]',
        // mask styles
        '[background:linear-gradient(transparent,transparent),linear-gradient(to_right,var(--color-from),var(--color-to))] [background-clip:padding-box,border-box] [background-origin:border-box]',
        // pseudo element styles
        'after:absolute after:inset-0 after:rounded-[inherit] after:[border:calc(var(--border-width)*1px)_solid_transparent] after:[background:linear-gradient(transparent,transparent),linear-gradient(to_right,var(--color-from),var(--color-to))] after:[background-clip:padding-box,border-box] after:[background-origin:border-box] after:[mask:linear-gradient(#fff_0_0)_padding-box,linear-gradient(#fff_0_0)] after:[mask-composite:intersect] after:[content:""]',
        // animation
        'after:[animation:border-beam_calc(var(--duration)*1s)_linear_infinite]',
        className
      )}
    />
  )
}

