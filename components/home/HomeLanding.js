'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import MagnesioCoverVideo from '../ui/MagnesioCoverVideo'

const HOME_VIDEO_URL =
  'https://res.cloudinary.com/dtqn1cqpj/video/upload/v1780883647/VID-20260605-WA0011_n4p0bc.mp4'

const CYAN = '#00E5FF'
const BRAND_PURPLE = '#A78BFA'
const BRAND_PURPLE_STRONG = '#8B6FD6'
const PANEL_BG = '#F3F4F6'
const TEXT_PRIMARY = '#111827'
const TEXT_SECONDARY = 'rgba(17, 24, 39, 0.62)'
const TEXT_MUTED = 'rgba(17, 24, 39, 0.42)'
const LOGO_SRC = '/images/logo.png'
const DESKTOP_SIDE_INSET = 16
const DESKTOP_SIDE_INSET_RIGHT = 20

const TEST_LINKS = [
  {
    href: '/magnesio',
    tag: 'Magnesio',
    headline: '¿Calambres, mal sueño o fatiga?',
    iconSrc: '/images/home/magnesio.png',
    accent: '#00E5FF',
  },
  {
    href: '/fatiga-cerebral',
    tag: 'Fatiga cerebral',
    headline: '¿Agotamiento mental o sin concentración?',
    iconSrc: '/images/home/fatiga-cerebral.png',
    accent: '#2E6DA4',
  },
  {
    href: '/creatina',
    tag: 'Creatina',
    headline: '¿Tu cuerpo ya no rinde igual?',
    iconSrc: '/images/home/creatina.png',
    accent: '#F59E0B',
  },
  {
    href: '/alzheimer',
    tag: 'Memoria',
    headline: '¿Olvidos o niebla mental?',
    iconSrc: '/images/home/alzheimer.png',
    accent: '#2E7D52',
  },
  {
    href: '/migrana',
    tag: 'Migraña',
    headline: '¿Dolores de cabeza o migrañas fuertes?',
    iconSrc: '/images/home/migrana.png',
    accent: '#C0394F',
  },
]

const MOBILE_MAX = 640
const DESKTOP_MIN = 1100

function getViewport(width) {
  if (width <= MOBILE_MAX) return 'phone'
  if (width < DESKTOP_MIN) return 'tablet'
  return 'desktop'
}

function CtaArrow({ stroke = CYAN, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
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

function TestSymptomCard({ item, cardSize = 'phone' }) {
  const isDesktop = cardSize === 'desktop'
  const iconSize = cardSize === 'desktop' ? 104 : cardSize === 'tablet' ? 92 : 88
  const btnSize = cardSize === 'desktop' ? 34 : 32

  return (
    <Link
      href={item.href}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: cardSize === 'tablet' ? 12 : isDesktop ? 10 : 8,
        width: '100%',
        padding:
          cardSize === 'tablet'
            ? '12px 14px 12px 16px'
            : isDesktop
              ? '10px 12px 10px 14px'
              : '12px 10px 12px 12px',
        borderRadius: isDesktop ? 14 : 16,
        border: `1.5px solid ${item.accent}55`,
        borderLeft: `4px solid ${item.accent}`,
        background: `linear-gradient(135deg, #ffffff 0%, ${item.accent}0c 52%, ${item.accent}18 100%)`,
        color: TEXT_PRIMARY,
        textDecoration: 'none',
        boxShadow: `0 4px 18px rgba(17, 24, 39, 0.08), 0 0 0 1px ${item.accent}14`,
        transition:
          'background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        boxSizing: 'border-box',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.background = `linear-gradient(135deg, #ffffff 0%, ${item.accent}16 55%, ${item.accent}24 100%)`
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = `0 10px 28px rgba(17, 24, 39, 0.12), 0 0 20px ${item.accent}22`
        e.currentTarget.style.borderColor = `${item.accent}88`
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background = `linear-gradient(135deg, #ffffff 0%, ${item.accent}0c 52%, ${item.accent}18 100%)`
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = `0 4px 18px rgba(17, 24, 39, 0.08), 0 0 0 1px ${item.accent}14`
        e.currentTarget.style.borderColor = `${item.accent}55`
      }}
    >
      <img
        src={item.iconSrc}
        alt=""
        width={iconSize}
        height={iconSize}
        style={{
          width: iconSize,
          height: iconSize,
          minWidth: iconSize,
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0,
        }}
      />

      <span
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: isDesktop ? 4 : 5,
          paddingRight: 4,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            width: 'fit-content',
            maxWidth: '100%',
            fontSize: isDesktop ? 7 : 7,
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: item.accent,
            background: `${item.accent}18`,
            border: `1px solid ${item.accent}44`,
            borderRadius: 99,
            padding: isDesktop ? '2px 5px' : '2px 6px',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {item.tag}
        </span>
        <span
          style={{
            display: 'block',
            fontSize:
              cardSize === 'desktop'
                ? 14
                : cardSize === 'tablet'
                  ? 15
                  : 'clamp(13px, 3.6vw, 15px)',
            fontWeight: 800,
            lineHeight: 1.22,
            letterSpacing: '-0.02em',
            color: TEXT_PRIMARY,
          }}
        >
          {item.headline}
        </span>
      </span>

      <span
        aria-hidden
        style={{
          width: btnSize,
          height: btnSize,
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
        <CtaArrow stroke="#fff" size={cardSize === 'desktop' ? 13 : 12} />
      </span>
    </Link>
  )
}

const CAPSULE_SUBTITLE =
  'Diseñé estas evaluaciones orientativas para ayudarte a entender cómo te sientes. Cada una toma menos de 3 minutos.'

function HomeIntro({
  isDesktop = false,
  compact = false,
  capsule = false,
  showSubtitle = true,
}) {
  return (
    <>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          alignSelf: 'flex-start',
          background: 'rgba(255,255,255,0.85)',
          border: `1px solid ${BRAND_PURPLE}`,
          borderRadius: 99,
          padding: capsule ? '6px 14px' : compact ? '5px 12px' : isDesktop ? '5px 12px' : '6px 14px',
          marginBottom: capsule ? 10 : compact ? 8 : isDesktop ? 4 : 2,
        }}
      >
        <span style={{ fontSize: capsule ? 15 : compact ? 13 : 14 }} aria-hidden>
          🩺
        </span>
        <span
          style={{
            fontSize: capsule ? 11 : compact ? 10 : 10,
            fontWeight: 800,
            color: BRAND_PURPLE_STRONG,
            letterSpacing: '1.6px',
            textTransform: 'uppercase',
          }}
        >
          5 evaluaciones listas para ti
        </span>
      </div>

      <p
        style={{
          margin: capsule ? '0 0 0' : '0 0 6px',
          fontSize: capsule
            ? 'clamp(28px, 3.2vw, 42px)'
            : compact
              ? 'clamp(20px, 2vw, 26px)'
              : isDesktop
                ? 'clamp(26px, 2.4vw, 36px)'
                : 'clamp(22px, 6vw, 28px)',
          fontWeight: 900,
          lineHeight: capsule ? 1.05 : 1.1,
          letterSpacing: '-0.03em',
          color: TEXT_PRIMARY,
        }}
      >
        Elige tu test{' '}
        <span style={{ color: BRAND_PURPLE_STRONG }}>de bienestar</span>
      </p>

      {showSubtitle ? (
        <p
          style={{
            margin: 0,
            fontSize: capsule ? 15 : compact ? 13 : isDesktop ? 14 : 13,
            lineHeight: 1.5,
            color: TEXT_SECONDARY,
            fontWeight: 500,
            maxWidth: capsule ? 'none' : undefined,
          }}
        >
          {CAPSULE_SUBTITLE}
        </p>
      ) : null}
    </>
  )
}

function DesktopHeroCapsule() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        padding: '28px 32px',
        borderRadius: 24,
        background: '#ffffff',
        border: '1px solid rgba(17, 24, 39, 0.1)',
        boxShadow:
          '0 10px 40px rgba(17, 24, 39, 0.1), 0 0 0 1px rgba(17, 24, 39, 0.04)',
        marginBottom: 20,
        flexShrink: 0,
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 28,
          width: '100%',
        }}
      >
        <img
          src={LOGO_SRC}
          alt="FuncionA+ by Doctor Bello"
          style={{
            display: 'block',
            width: 'auto',
            height: 'auto',
            maxHeight: 148,
            objectFit: 'contain',
            flexShrink: 0,
          }}
        />
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          <HomeIntro isDesktop capsule showSubtitle={false} />
        </div>
      </div>

      <p
        style={{
          margin: 0,
          width: '100%',
          fontSize: 15,
          lineHeight: 1.55,
          color: TEXT_SECONDARY,
          fontWeight: 500,
        }}
      >
        {CAPSULE_SUBTITLE}
      </p>
    </div>
  )
}

function TestLinksNav({ cardSize = 'phone' }) {
  const isDesktop = cardSize === 'desktop'
  return (
    <nav
      aria-label="Tests de salud"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: isDesktop ? 6 : cardSize === 'tablet' ? 8 : 8,
        width: '100%',
        paddingLeft: isDesktop ? DESKTOP_SIDE_INSET : 0,
        paddingRight: isDesktop ? DESKTOP_SIDE_INSET_RIGHT : 0,
      }}
    >
      {TEST_LINKS.map((item) => (
        <TestSymptomCard key={item.href} item={item} cardSize={cardSize} />
      ))}
    </nav>
  )
}

function ContentPanel({ cardSize = 'phone' }) {
  const isDesktop = cardSize === 'desktop'
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        maxWidth:
          cardSize === 'tablet'
            ? 720
            : isDesktop
              ? 520
              : 'min(100%, 520px)',
        margin: isDesktop || cardSize === 'tablet' ? '0 auto' : '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: 10,
        boxSizing: 'border-box',
      }}
    >
      <HomeIntro isDesktop={isDesktop} compact={!isDesktop} />

      <TestLinksNav cardSize={cardSize} />

      <p
        style={{
          margin: isDesktop ? '8px 0 0' : '10px 0 0',
          fontSize: 9,
          color: TEXT_MUTED,
          lineHeight: 1.55,
        }}
      >
        Herramientas educativas: no reemplazan una consulta médica conmigo.
      </p>
    </div>
  )
}

function DesktopContentPanel() {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: 0,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          padding: `0 ${DESKTOP_SIDE_INSET_RIGHT}px 0 ${DESKTOP_SIDE_INSET}px`,
        }}
      >
        <DesktopHeroCapsule />
      </div>
      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <TestLinksNav cardSize="desktop" />
        <p
          style={{
            margin: '8px 0 0',
            padding: `0 ${DESKTOP_SIDE_INSET_RIGHT}px 0 ${DESKTOP_SIDE_INSET}px`,
            fontSize: 9,
            color: TEXT_MUTED,
            lineHeight: 1.55,
          }}
        >
          Herramientas educativas: no reemplazan una consulta médica conmigo.
        </p>
      </div>
    </div>
  )
}

export default function HomeLanding() {
  const [viewport, setViewport] = useState('desktop')

  useEffect(() => {
    const check = () => setViewport(getViewport(window.innerWidth))
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  if (viewport === 'phone') {
    return (
      <div
        className="cover-mobile-shell"
        style={{
          '--cover-fade-end': PANEL_BG,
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
          <div className="cover-mobile-video">
            <MagnesioCoverVideo
              videoSrc={HOME_VIDEO_URL}
              objectPosition="center 18%"
              audioControlCorner="top-right"
            />
            <div aria-hidden className="cover-mobile-video-fade" />
          </div>
        </div>

        <div
          className="cover-mobile-logo"
          style={{
            position: 'absolute',
            left: '50%',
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
          <ContentPanel cardSize="phone" />
        </div>
      </div>
    )
  }

  if (viewport === 'tablet') {
    return (
      <div
        className="cover-mobile-shell cover-tablet-shell"
        style={{
          '--cover-fade-end': PANEL_BG,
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
          <div className="cover-mobile-video cover-tablet-video">
            <MagnesioCoverVideo
              videoSrc={HOME_VIDEO_URL}
              objectFit="contain"
              objectPosition="center center"
              audioControlCorner="top-right"
            />
          </div>
        </div>

        <div
          style={{
            flex: '0 0 auto',
            background: PANEL_BG,
            marginTop: '-1px',
            padding: '24px max(28px, 4vw) max(32px, calc(20px + env(safe-area-inset-bottom, 0px)))',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <DesktopHeroCapsule />
            <TestLinksNav cardSize="tablet" />
            <p
              style={{
                margin: '12px 0 0',
                fontSize: 10,
                color: TEXT_MUTED,
                lineHeight: 1.55,
                textAlign: 'center',
              }}
            >
              Herramientas educativas: no reemplazan una consulta médica conmigo.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        width: '100vw',
        minHeight: '100vh',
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
          height: '100vh',
          position: 'sticky',
          top: 0,
          alignSelf: 'flex-start',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <MagnesioCoverVideo
          videoSrc={HOME_VIDEO_URL}
          objectPosition="center 20%"
          audioControlCorner="bottom-right"
        />
      </div>

      <div
        style={{
          width: '50%',
          height: '100vh',
          background: PANEL_BG,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          padding: '16px 24px 20px 0',
          position: 'relative',
          overflowY: 'auto',
          overflowX: 'hidden',
          flexShrink: 0,
          boxSizing: 'border-box',
        }}
      >
        <DesktopContentPanel />
      </div>
    </div>
  )
}
