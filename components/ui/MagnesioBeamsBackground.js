'use client'

import { useEffect, useRef } from 'react'

const OPACITY_MAP = { subtle: 0.55, medium: 0.75, strong: 1.32 }
const NUM_BEAMS = 14

/**
 * Fondo animado tipo “beams” (canvas), pensado para el panel #050F2E de la portada magnesio.
 * Sin dependencias extra: solo React + canvas 2D.
 */
export default function MagnesioBeamsBackground({ intensity = 'medium' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const beamsRef = useRef([])
  const rafRef = useRef(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const opacityMult = OPACITY_MAP[intensity] ?? OPACITY_MAP.medium
    const strongBoost = intensity === 'strong' ? 1.22 : 1

    function createBeam(w, h, index, total) {
      const angle = -35 + Math.random() * 10
      const column = index % 3
      const spacing = w / 3 || 1
      return {
        x:
          column * spacing +
          spacing / 2 +
          (Math.random() - 0.5) * spacing * 0.55,
        y: Math.random() * h * 0.9,
        width: 24 + Math.random() * 48,
        length: Math.max(h, 400) * 2.2,
        angle,
        speed: 0.35 + Math.random() * 0.75,
        opacity: (0.06 + Math.random() * 0.1) * strongBoost,
        hue: 178 + (index * 32) / Math.max(total, 1) + Math.random() * 18,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.012 + Math.random() * 0.022,
      }
    }

    function resetBeam(beam, index, total, w, h) {
      const column = index % 3
      const spacing = w / 3 || 1
      beam.y = h + 120
      beam.x =
        column * spacing +
        spacing / 2 +
        (Math.random() - 0.5) * spacing * 0.5
      beam.width = 70 + Math.random() * 90
      beam.speed = 0.4 + Math.random() * 0.55
      beam.hue = 182 + (index * 40) / Math.max(total, 1)
      beam.opacity = (0.08 + Math.random() * 0.08) * strongBoost
      return beam
    }

    function drawBeam(beam) {
      ctx.save()
      ctx.translate(beam.x, beam.y)
      ctx.rotate((beam.angle * Math.PI) / 180)

      const pulsingOpacity =
        beam.opacity *
        (0.82 + Math.sin(beam.pulse) * 0.18) *
        opacityMult

      const g = ctx.createLinearGradient(0, 0, 0, beam.length)
      g.addColorStop(0, `hsla(${beam.hue}, 88%, 62%, 0)`)
      g.addColorStop(0.12, `hsla(${beam.hue}, 88%, 62%, ${pulsingOpacity * 0.45})`)
      g.addColorStop(0.42, `hsla(${beam.hue}, 88%, 62%, ${pulsingOpacity})`)
      g.addColorStop(0.58, `hsla(${beam.hue}, 88%, 62%, ${pulsingOpacity})`)
      g.addColorStop(0.88, `hsla(${beam.hue}, 88%, 62%, ${pulsingOpacity * 0.45})`)
      g.addColorStop(1, `hsla(${beam.hue}, 88%, 62%, 0)`)

      ctx.fillStyle = g
      ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length)
      ctx.restore()
    }

    function layout() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      if (w < 2 || h < 2) return
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      beamsRef.current = Array.from({ length: NUM_BEAMS }, (_, i) =>
        createBeam(w, h, i, NUM_BEAMS)
      )
    }

    function animate() {
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      if (!ctx || w < 2 || h < 2) {
        rafRef.current = requestAnimationFrame(animate)
        return
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.filter = 'blur(28px)'

      const total = beamsRef.current.length
      beamsRef.current.forEach((beam, index) => {
        beam.y -= beam.speed
        beam.pulse += beam.pulseSpeed
        if (beam.y + beam.length < -80) {
          resetBeam(beam, index, total, w, h)
        }
        drawBeam(beam)
      })

      ctx.filter = 'none'
      rafRef.current = requestAnimationFrame(animate)
    }

    layout()
    const ro = new ResizeObserver(() => {
      layout()
    })
    ro.observe(wrap)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      ro.disconnect()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [intensity])

  const overlayBg =
    intensity === 'strong'
      ? 'linear-gradient(165deg, rgba(5,15,46,0.80) 0%, rgba(5,15,46,0.66) 45%, rgba(5,15,46,0.82) 100%)'
      : 'linear-gradient(165deg, rgba(5,15,46,0.88) 0%, rgba(5,15,46,0.78) 45%, rgba(5,15,46,0.9) 100%)'

  return (
    <div
      ref={wrapRef}
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
      {/* Mantiene el tono #050F2E y deja ver los beams con sutileza */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: overlayBg,
          animation: 'beamsOverlayPulse 12s ease-in-out infinite',
        }}
      />
    </div>
  )
}
