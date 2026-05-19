import { useEffect, useRef } from 'react'
import './FireCanvas.css'

export default function FireCanvas({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return

    // Small delay so fire starts as the last character lands
    const startTimer = setTimeout(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      const dpr = window.devicePixelRatio || 1
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.scale(dpr, dpr)

      const particles = []
      let frame = 0
      let raf

      const spawn = () => ({
        x: W * 0.05 + Math.random() * W * 0.9,
        y: H * 0.98,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(Math.random() * 3 + 2),
        life: 0,
        maxLife: Math.random() * 90 + 55,
        r: Math.random() * 18 + 8,
        seed: Math.random() * 100,
      })

      const getColor = (t, alpha) => {
        // t 0→1: hot (white-yellow) → orange → red → transparent
        let r, g, b
        if (t < 0.25) {
          r = 255; g = Math.floor(255 - t * 4 * 55); b = Math.floor(180 - t * 4 * 180)
        } else if (t < 0.55) {
          const s = (t - 0.25) / 0.3
          r = 255; g = Math.floor(200 - s * 160); b = 0
        } else {
          const s = (t - 0.55) / 0.45
          r = Math.floor(255 - s * 120); g = Math.floor(40 - s * 40); b = 0
        }
        return `rgba(${r},${g},${b},${alpha})`
      }

      const tick = () => {
        ctx.clearRect(0, 0, W, H)

        // Spawn burst for first ~2.5s (150 frames), then tail off
        if (frame < 150 && frame % 2 === 0) {
          particles.push(spawn())
          if (frame < 20) particles.push(spawn()) // initial burst
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]
          p.life++
          const t = p.life / p.maxLife
          if (t >= 1 || p.r < 0.8) { particles.splice(i, 1); continue }

          // Turbulent horizontal drift
          p.x += p.vx + Math.sin(frame * 0.06 + p.seed) * 0.5
          p.y += p.vy
          p.r *= 0.989

          // Fade in quickly, then fade out
          const alpha = t < 0.15
            ? (t / 0.15) * 0.85
            : (1 - (t - 0.15) / 0.85) * 0.85

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
          grad.addColorStop(0, getColor(t, alpha))
          grad.addColorStop(0.45, getColor(Math.min(t + 0.25, 1), alpha * 0.45))
          grad.addColorStop(1, 'rgba(0,0,0,0)')

          ctx.beginPath()
          ctx.fillStyle = grad
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }

        frame++
        if (frame < 250 || particles.length > 0) {
          raf = requestAnimationFrame(tick)
        }
      }

      raf = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(raf)
    }, 500)

    return () => clearTimeout(startTimer)
  }, [active])

  return <canvas ref={canvasRef} className="fire-canvas" />
}
