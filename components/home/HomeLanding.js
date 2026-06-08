'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import MagnesioBeamsBackground from '../ui/MagnesioBeamsBackground'
import MagnesioCoverVideo from '../ui/MagnesioCoverVideo'

const HOME_VIDEO_URL =
  'https://res.cloudinary.com/dtqn1cqpj/video/upload/v1780883647/VID-20260605-WA0011_n4p0bc.mp4'

const CYAN = '#00E5FF'
const PANEL_BG = '#050F2E'
const LOGO_SRC = '/images/logo.png'

const TEST_LINKS = [
  {
    href: '/magnesio',
    tag: 'Test de magnesio',
    headline: '¿Calambres, mal sueño o fatiga sin explicación?',
    subtext:
      'Descubre si tus niveles de magnesio están afectando tu cuerpo',
    icon: '⚕️',
    accent: '#00E5FF',
  },
  {
    href: '/fatiga-cerebral',
    tag: 'Test de fatiga cerebral',
    headline: '¿No puedes concentrarte o te sientes agotado mentalmente?',
    subtext:
      'Evalúa el estado de tu energía cognitiva en menos de 3 minutos',
    icon: '🧠',
    accent: '#2E6DA4',
  },
  {
    href: '/creatina',
    tag: 'Test de Creatina',
    headline: '¿Sientes que tu cuerpo no rinde como antes, aunque te esfuerces?',
    subtext:
      'Descubre si tu músculo y energía necesitan soporte con creatina',
    icon: '💪',
    accent: '#F59E0B',
  },
  {
    href: '/alzheimer',
    tag: 'Test de memoria (factores)',
    headline: '¿Olvidas cosas con frecuencia o sientes niebla mental?',
    subtext:
      'Conoce tu nivel de riesgo cognitivo con un test interactivo',
    icon: '🔬',
    accent: '#2E7D52',
  },
  {
    href: '/migrana',
    tag: 'Test de migraña',
    headline: '¿Sufres dolores de cabeza frecuentes o migrañas intensas?',
    subtext:
      'Identifica el perfil de tu migraña y recibe orientación personalizada',
    icon: '⚡',
    accent: '#C0394F',
  },
]

function CtaArrow({ stroke = CYAN }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TestSymptomCard({ item, isDesktop = false }) {
  return (
    <Link
      href={item.href}
      style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: isDesktop ? 14 : 12,
        width: '100%',
        padding: isDesktop ? '18px 16px 18px 18px' : '16px 12px 16px 14px',
        borderRadius: '16px',
        border: `1.5px solid ${item.accent}66`,
        borderLeft: `4px solid ${item.accent}`,
        background: `linear-gradient(135deg, ${item.accent}14 0%, rgba(255,255,255,0.04) 48%, rgba(5,15,46,0.2) 100%)`,
        color: '#fff',
        textDecoration: 'none',
        boxShadow: `0 8px 28px rgba(0,0,0,0.28), 0 0 0 1px ${item.accent}18`,
        transition:
          'background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        boxSizing: 'border-box',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.background = `linear-gradient(135deg, ${item.accent}22 0%, rgba(255,255,255,0.08) 50%, rgba(5,15,46,0.15) 100%)`
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,0,0,0.34), 0 0 24px ${item.accent}28`
        e.currentTarget.style.borderColor = `${item.accent}99`
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background = `linear-gradient(135deg, ${item.accent}14 0%, rgba(255,255,255,0.04) 48%, rgba(5,15,46,0.2) 100%)`
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = `0 8px 28px rgba(0,0,0,0.28), 0 0 0 1px ${item.accent}18`
        e.currentTarget.style.borderColor = `${item.accent}66`
      }}
    >
      <span
        aria-hidden
        style={{
          width: isDesktop ? 44 : 40,
          height: isDesktop ? 44 : 40,
          borderRadius: '12px',
          background: `${item.accent}20`,
          border: `1px solid ${item.accent}44`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isDesktop ? 20 : 18,
          flexShrink: 0,
          alignSelf: 'center',
        }}
      >
        {item.icon}
      </span>

      <span
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          paddingRight: 4,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: item.accent,
            background: `${item.accent}18`,
            border: `1px solid ${item.accent}44`,
            borderRadius: 99,
            padding: '3px 8px',
            lineHeight: 1.2,
          }}
        >
          {item.tag}
        </span>
        <span
          style={{
            display: 'block',
            fontSize: isDesktop ? 16 : 'clamp(14px, 3.8vw, 15px)',
            fontWeight: 800,
            lineHeight: 1.3,
            letterSpacing: '-0.02em',
            color: '#fff',
          }}
        >
          {item.headline}
        </span>
        <span
          style={{
            display: 'block',
            fontSize: isDesktop ? 12 : 11,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.58)',
            lineHeight: 1.45,
          }}
        >
          {item.subtext}
        </span>
      </span>

      <span
        aria-hidden
        style={{
          width: isDesktop ? 40 : 36,
          height: isDesktop ? 40 : 36,
          borderRadius: '50%',
          background: item.accent,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          alignSelf: 'center',
          boxShadow: `0 4px 14px ${item.accent}55`,
        }}
      >
        <CtaArrow stroke="#fff" />
      </span>
    </Link>
  )
}

function ContentPanel({ isDesktop = false }) {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        maxWidth: isDesktop ? 520 : 'min(100%, 520px)',
        margin: isDesktop ? undefined : '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: isDesktop ? 12 : 10,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          alignSelf: 'flex-start',
          background: 'rgba(255,255,255,0.08)',
          border: `1px solid ${CYAN}`,
          borderRadius: 99,
          padding: isDesktop ? '5px 12px' : '6px 14px',
          marginBottom: isDesktop ? 4 : 2,
        }}
      >
        <span style={{ fontSize: 14 }} aria-hidden>
          🩺
        </span>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            color: CYAN,
            letterSpacing: '1.6px',
            textTransform: 'uppercase',
          }}
        >
          4 evaluaciones disponibles
        </span>
      </div>

      <p
        style={{
          margin: '0 0 6px',
          fontSize: isDesktop ? 'clamp(26px, 2.4vw, 36px)' : 'clamp(22px, 6vw, 28px)',
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          color: '#fff',
        }}
      >
        Elige tu test
        <span style={{ display: 'block', color: CYAN, textShadow: '0 0 28px rgba(0,229,255,0.28)' }}>
          de bienestar
        </span>
      </p>

      <p
        style={{
          margin: '0 0 14px',
          fontSize: isDesktop ? 14 : 13,
          lineHeight: 1.5,
          color: 'rgba(255,255,255,0.62)',
          fontWeight: 500,
        }}
      >
        Evaluaciones orientativas diseñadas por el Dr. Bello. Menos de 3 minutos
        cada una.
      </p>

      <nav
        aria-label="Tests de salud"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: isDesktop ? 12 : 10,
          width: '100%',
        }}
      >
        {TEST_LINKS.map((item) => (
          <TestSymptomCard key={item.href} item={item} isDesktop={isDesktop} />
        ))}
      </nav>

      <p
        style={{
          margin: isDesktop ? '14px 0 0' : '12px 0 0',
          fontSize: 10,
          color: 'rgba(255,255,255,0.35)',
          lineHeight: 1.55,
        }}
      >
        Herramientas educativas. No reemplazan diagnóstico profesional.
      </p>
    </div>
  )
}

export default function HomeLanding() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 641)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  if (isMobile) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: '100%',
          overflowX: 'hidden',
          overflowY: 'auto',
          background: PANEL_BG,
          fontFamily: 'var(--font-montserrat), var(--font-poppins), system-ui, sans-serif',
        }}
      >
        <div style={{ position: 'relative', flexShrink: 0, zIndex: 1 }}>
          <div
            style={{
              height: '63vh',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <MagnesioCoverVideo
              videoSrc={HOME_VIDEO_URL}
              objectPosition="center top"
              audioControlCorner="top-right"
            />
            <div
              aria-hidden
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: '32%',
                background: `linear-gradient(to bottom,
                  transparent 0%,
                  rgba(5, 15, 46, 0.18) 42%,
                  rgba(5, 15, 46, 0.62) 78%,
                  ${PANEL_BG} 100%)`,
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 'calc(63vh + 22px)',
            transform: 'translate(-50%, -50%)',
            zIndex: 60,
            lineHeight: 0,
            pointerEvents: 'none',
          }}
        >
          <img
            src={LOGO_SRC}
            alt="FuncionA+ by Doctor Bello"
            style={{
              display: 'block',
              maxHeight: 'min(160px, 28vh)',
              width: 'auto',
              maxWidth: 'min(88vw, 340px)',
              objectFit: 'contain',
            }}
          />
        </div>

        <div
          style={{
            flex: '0 0 auto',
            background: PANEL_BG,
            marginTop: '-1px',
            padding:
              '0 max(14px, 5vw) max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
            paddingTop: 'calc(22px + min(76px, 13vh) + 6px)',
            position: 'relative',
            zIndex: 2,
            overflow: 'hidden',
          }}
        >
          <MagnesioBeamsBackground intensity="medium" />
          <ContentPanel />
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'row',
        overflow: 'hidden',
        background: PANEL_BG,
        fontFamily: 'var(--font-montserrat), var(--font-poppins), system-ui, sans-serif',
      }}
    >
      <div
        style={{
          width: '50%',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <MagnesioCoverVideo
          videoSrc={HOME_VIDEO_URL}
          objectPosition="center center"
          audioControlCorner="bottom-right"
        />
      </div>

      <div
        style={{
          width: '50%',
          height: '100%',
          background: PANEL_BG,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          padding: '32px 48px 28px',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <MagnesioBeamsBackground intensity="strong" />
        <img
          src={LOGO_SRC}
          alt="FuncionA+ by Doctor Bello"
          style={{
            position: 'relative',
            zIndex: 2,
            maxHeight: 100,
            width: 'auto',
            marginBottom: 20,
            objectFit: 'contain',
            alignSelf: 'flex-start',
          }}
        />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <ContentPanel isDesktop />
        </div>
      </div>
    </div>
  )
}
