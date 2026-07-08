'use client'

import { useEffect, useRef, useState } from 'react'

export const MAGNESIO_COVER_VIDEO_URL =
  'https://res.cloudinary.com/dtqn1cqpj/video/upload/v1780883474/VID-20260607-WA0017_ghfjxr.mp4'

const CYAN = '#00E5FF'

const VIDEO_CTRL_STYLES = `
  @keyframes mgCtrlPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,255,0.35), 0 6px 20px rgba(0,0,0,0.4); }
    50% { box-shadow: 0 0 0 6px rgba(0,229,255,0), 0 6px 20px rgba(0,0,0,0.4); }
  }
  @media (prefers-reduced-motion: reduce) {
    @keyframes mgCtrlPulse { 0%, 100% { box-shadow: 0 4px 14px rgba(0,0,0,0.35); } }
  }
`

function IconPlay({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <polygon points="8,5 19,12 8,19" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconPause({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
    </svg>
  )
}

function IconMuted({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  )
}

function IconUnmuted({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function VideoCtrlBtn({ active, highlight, children, style, ...props }) {
  return (
    <button
      type="button"
      {...props}
      style={{
        width: '40px',
        height: '40px',
        padding: 0,
        borderRadius: '50%',
        border: active
          ? `1.5px solid rgba(0,229,255,0.75)`
          : '1.5px solid rgba(255,255,255,0.25)',
        background: 'rgba(5, 15, 46, 0.55)',
        backdropFilter: 'blur(14px) saturate(1.2)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
        color: active ? CYAN : '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
        transition: 'border-color 0.2s ease, transform 0.15s ease',
        animation: highlight ? 'mgCtrlPulse 2.4s ease-in-out infinite' : undefined,
        boxShadow:
          '0 6px 20px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.12)',
        ...style,
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = 'scale(0.94)'
        props.onMouseDown?.(e)
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        props.onMouseUp?.(e)
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        props.onMouseLeave?.(e)
      }}
    >
      {children}
    </button>
  )
}

export default function MagnesioCoverVideo({
  objectPosition = 'center center',
  objectFit = 'cover',
  /** En móvil el clip-path recorta abajo; controles arriba */
  audioControlCorner = 'bottom-right',
  videoSrc = MAGNESIO_COVER_VIDEO_URL,
}) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(true)

  const controlsOnTop = audioControlCorner === 'top-right'

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)

    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)

    video.muted = true
    const tryPlay = () => {
      video.play().catch(() => setPlaying(false))
    }
    tryPlay()
    video.addEventListener('loadeddata', tryPlay)

    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('loadeddata', tryPlay)
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  const toggleAudio = () => {
    const video = videoRef.current
    if (!video) return

    const nextMuted = !muted
    if (!nextMuted) {
      video.muted = false
      video.volume = 1
      setMuted(false)
      video.play().catch(() => {})
    } else {
      video.muted = true
      setMuted(true)
    }
  }

  const edgeInset = controlsOnTop
    ? { top: 'max(12px, env(safe-area-inset-top, 0px))' }
    : { bottom: '12px' }

  return (
    <>
      <style>{VIDEO_CTRL_STYLES}</style>

      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="auto"
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit,
          objectPosition,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <VideoCtrlBtn
        onClick={togglePlay}
        aria-label={playing ? 'Pausar video' : 'Reproducir video'}
        title={playing ? 'Pausar' : 'Reproducir'}
        style={{
          position: 'absolute',
          left: '12px',
          ...edgeInset,
          zIndex: 30,
          ...(playing ? {} : { paddingLeft: '3px' }),
        }}
      >
        {playing ? <IconPause /> : <IconPlay />}
      </VideoCtrlBtn>

      <VideoCtrlBtn
        onClick={toggleAudio}
        active={!muted}
        highlight={muted}
        aria-pressed={!muted}
        aria-label={muted ? 'Activar sonido' : 'Silenciar'}
        title={muted ? 'Activar sonido' : 'Silenciar'}
        style={{
          position: 'absolute',
          right: '12px',
          ...edgeInset,
          zIndex: 30,
        }}
      >
        {muted ? <IconMuted /> : <IconUnmuted />}
      </VideoCtrlBtn>
    </>
  )
}
