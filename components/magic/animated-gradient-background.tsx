'use client'

import { useEffect, useRef } from 'react'

export function AnimatedGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const c = canvas
    const context = ctx

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      c.width = window.innerWidth * dpr
      c.height = window.innerHeight * dpr
      c.style.width = `${window.innerWidth}px`
      c.style.height = `${window.innerHeight}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const particles: {
      x: number
      y: number
      vx: number
      vy: number
      radius: number
    }[] = []

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      })
    }

    let animationId: number

    function animate() {
      context.fillStyle = 'rgba(15, 23, 42, 0.1)'
      context.fillRect(0, 0, window.innerWidth, window.innerHeight)

      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1

        context.beginPath()
        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        context.fillStyle = 'rgba(168, 85, 247, 0.4)'
        context.fill()
      })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i]
          const p2 = particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            context.beginPath()
            context.moveTo(p1.x, p1.y)
            context.lineTo(p2.x, p2.y)
            context.strokeStyle = `rgba(168, 85, 247, ${0.3 * (1 - distance / 120)})`
            context.lineWidth = 0.5
            context.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{
        background:
          'linear-gradient(135deg, #4c1d95 0%, #6b21a8 50%, #7c3aed 100%)',
      }}
    />
  )
}
