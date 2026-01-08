'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function AuroraBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #4c1d95 0%, #6b21a8 30%, #7c3aed 60%, #a855f7 100%)',
        }}
        animate={{
          background: [
            'linear-gradient(135deg, #4c1d95 0%, #6b21a8 30%, #7c3aed 60%, #a855f7 100%)',
            'linear-gradient(225deg, #6b21a8 0%, #7c3aed 30%, #a855f7 60%, #c026d3 100%)',
            'linear-gradient(315deg, #7c3aed 0%, #a855f7 30%, #c026d3 60%, #db2777 100%)',
            'linear-gradient(135deg, #4c1d95 0%, #6b21a8 30%, #7c3aed 60%, #a855f7 100%)',
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        animate={{
          x: [0, 60, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  )
}

