'use client'

import { useLayoutEffect, useState } from 'react'

import MagnesioBeamsBackground from '../ui/MagnesioBeamsBackground'
import MagnesioCoverVideo from '../ui/MagnesioCoverVideo'

const DEFAULT_LEGAL =
  'Herramienta educativa. No reemplaza diagnóstico profesional. Tus datos se usan solo para coordinar seguimiento con el Dr. Bello al indicar tu correo electrónico.'

/** Panel de texto coverTheme neon-dark (referencia clínica premium). */
const REF_PANEL_BG = '#050F2E'
const COVER_MOBILE_MAX = 640

function readIsMobileCover() {
  if (typeof window === 'undefined') return true
  const width = Math.min(
    window.innerWidth,
    document.documentElement?.clientWidth || window.innerWidth
  )
  return width <= COVER_MOBILE_MAX
}

const DEFAULT_MAGNESIO_SUBTITLE_KEYS = ['75%', 'subóptimos', 'magnesio']

function splitSubtitleWithHighlights(text, highlightKeys, cyan) {
  if (!text) return null
  if (!highlightKeys || highlightKeys.length === 0) {
    return (
      <span style={{ color: 'rgba(255,255,255,0.65)' }}>{text}</span>
    )
  }
  const escaped = highlightKeys.map((k) =>
    String(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  )
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = text.split(re)
  return (
    <span style={{ color: 'rgba(255,255,255,0.65)' }}>
      {parts.map((part, i) => {
        if (!part) return null
        const hit = highlightKeys.some(
          (k) => part.toLowerCase() === String(k).toLowerCase()
        )
        return hit ? (
          <span key={i} style={{ color: cyan, fontWeight: 700 }}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      })}
    </span>
  )
}

function renderNeonHeadlineBlock(headline, cyan, isDesktop) {
  if (!headline) return null
  const segments = headline.split(',').map((s) => s.trim()).filter(Boolean)
  const titleSize = isDesktop
    ? 'clamp(28px, 2.8vw, 48px)'
    : 'clamp(26px, 7.5vw, 40px)'
  const base = {
    margin: isDesktop ? '0 0 10px' : '0 0 8px',
    fontWeight: 900,
    lineHeight: isDesktop ? 1.04 : 1.08,
    letterSpacing: '-0.03em',
    fontStyle: 'normal',
    fontSize: titleSize,
    animation: isDesktop
      ? 'entrarDerecha 0.7s cubic-bezier(0.22,1,0.36,1) 0.35s both'
      : 'subirFade 0.7s ease 0.55s both',
  }
  if (segments.length < 2) {
    return (
      <p style={{ ...base, color: '#fff' }}>{headline}</p>
    )
  }
  return (
    <p style={base}>
      <span style={{ color: '#fff', display: 'block' }}>{segments[0]},</span>
      <span
        style={{
          color: cyan,
          display: 'block',
          textShadow: '0 0 28px rgba(0,229,255,0.28)',
        }}
      >
        {segments.slice(1).join(', ')}
      </span>
    </p>
  )
}

function NeonMedicalTextColumn({
  variant,
  data,
  headline,
  legal,
  coverLogoSrc,
  coverLogoAlt,
  handleStartClick,
  cyan,
  mobileLogoFloated = false,
}) {
  const isDesktop = variant === 'desktop'
  const topPillars =
    Array.isArray(data.coverTopPillars) && data.coverTopPillars.length > 0
      ? data.coverTopPillars
      : []
  const subtitleKeys =
    Array.isArray(data.coverSubtituloHighlights) &&
    data.coverSubtituloHighlights.length > 0
      ? data.coverSubtituloHighlights
      : data.id === 'magnesio'
        ? DEFAULT_MAGNESIO_SUBTITLE_KEYS
        : []
  const subtitle = data.coverSubtitulo ?? ''

  const ctaLabel = data.coverCtaLabel ?? 'Hacer diagnóstico'

  const btnNeonGlow = isDesktop
    ? 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 22px rgba(251, 0, 148, 0.12), 0 0 36px rgba(0, 100, 200, 0.07), 0 10px 32px rgba(0,0,0,0.5)'
    : 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px rgba(251, 0, 148, 0.22), 0 0 60px rgba(0, 80, 255, 0.12), 0 10px 36px rgba(0,0,0,0.45)'

  const btnNeonBase = {
    border: 'none',
    background: '#000000',
    color: '#ffffff',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    touchAction: 'manipulation',
    position: 'relative',
    zIndex: 10,
    overflow: 'visible',
    boxShadow: btnNeonGlow,
    width: isDesktop ? 'max-content' : '100%',
    maxWidth: '100%',
    justifyContent: isDesktop ? 'flex-start' : 'space-between',
    padding: isDesktop ? '14px 18px 14px 26px' : '14px 16px 14px 20px',
    animation: 'subirFade 0.7s ease 0.78s both',
  }

  const onBtnOver = (e) => {
    e.currentTarget.style.background = '#141416'
    e.currentTarget.style.boxShadow = isDesktop
      ? 'inset 0 1px 0 rgba(255,255,255,0.1), 0 0 30px rgba(251, 0, 148, 0.16), 0 0 44px rgba(0, 120, 255, 0.1), 0 12px 36px rgba(0,0,0,0.52)'
      : 'inset 0 1px 0 rgba(255,255,255,0.1), 0 0 48px rgba(251, 0, 148, 0.28), 0 0 72px rgba(0, 120, 255, 0.18), 0 14px 40px rgba(0,0,0,0.5)'
    e.currentTarget.style.transform = 'scale(1.02)'
    e.currentTarget.style.transition = 'all 0.2s ease'
  }
  const onBtnOut = (e) => {
    e.currentTarget.style.background = '#000000'
    e.currentTarget.style.boxShadow = btnNeonGlow
    e.currentTarget.style.transform = 'scale(1)'
    e.currentTarget.style.transition = 'all 0.2s ease'
  }

  const hideMobileLogoInFlow =
    mobileLogoFloated && !isDesktop && Boolean(coverLogoSrc)
  const showLogoRow = !hideMobileLogoInFlow || topPillars.length > 0

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        maxWidth: isDesktop ? '520px' : '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        textAlign: 'left',
        boxSizing: 'border-box',
        ...(hideMobileLogoInFlow
          ? { paddingTop: 'clamp(56px, 16vw, 96px)' }
          : {}),
      }}
    >
      {showLogoRow ? (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: topPillars.length > 0 ? 'flex-start' : 'center',
          gap: isDesktop ? '8px 12px' : '6px 10px',
          marginBottom:
            topPillars.length > 0
              ? isDesktop
                ? '16px'
                : '10px'
              : isDesktop
                ? '0px'
                : '4px',
          lineHeight: topPillars.length === 0 ? 0 : undefined,
          width: '100%',
          animation: isDesktop
            ? 'entrarDerecha 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s both'
            : 'subirFade 0.7s ease 0.4s both',
        }}
      >
        {coverLogoSrc && (!hideMobileLogoInFlow || topPillars.length > 0) ? (
          <img
            src={coverLogoSrc}
            alt={coverLogoAlt || 'Logo'}
            style={{
              maxHeight:
                topPillars.length > 0
                  ? isDesktop
                    ? 120
                    : 104
                  : isDesktop
                    ? 'min(284px, 48vh)'
                    : 'min(168px, 30vh)',
              height: 'auto',
              width: 'auto',
              maxWidth:
                topPillars.length > 0
                  ? isDesktop
                    ? 'min(400px, 52vw)'
                    : 'min(340px, 88vw)'
                  : isDesktop
                    ? 'min(520px, 96%)'
                    : 'min(92vw, 360px)',
              objectFit: 'contain',
              border: 'none',
              borderRadius: 0,
              flexShrink: 0,
              display: 'block',
              margin:
                topPillars.length > 0
                  ? 0
                  : isDesktop
                    ? '0 0 -10px 0'
                    : '0 0 -4px 0',
              boxSizing: 'border-box',
            }}
          />
        ) : null}
        {coverLogoSrc && topPillars.length > 0 ? (
          <div
            style={{
              width: '1px',
              height: isDesktop ? 64 : 56,
              background: 'rgba(255,255,255,0.22)',
              flexShrink: 0,
            }}
            aria-hidden
          />
        ) : null}
        {topPillars.length > 0 ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px 18px',
              flex: '1 1 140px',
              minWidth: 0,
            }}
          >
            {topPillars.map((p) => (
              <div
                key={p.etiqueta}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: isDesktop ? 15 : 13 }}>{p.icono}</span>
                <span
                  style={{
                    fontSize: isDesktop ? 8 : 7,
                    fontWeight: 800,
                    color: '#fff',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    lineHeight: 1.25,
                    maxWidth: isDesktop ? 120 : 100,
                  }}
                >
                  {p.etiqueta}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      ) : null}

      {data.coverBadge ? (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.08)',
            border: `1px solid ${cyan}`,
            borderRadius: '99px',
            padding: isDesktop ? '5px 12px' : '6px 14px',
            marginBottom: isDesktop ? '12px' : '8px',
            marginTop:
              topPillars.length > 0
                ? undefined
                : hideMobileLogoInFlow
                  ? 0
                  : isDesktop
                    ? -10
                    : -8,
            alignSelf: 'flex-start',
            animation: isDesktop
              ? 'entrarDerecha 0.7s cubic-bezier(0.22,1,0.36,1) 0.28s both'
              : 'subirFade 0.7s ease 0.52s both',
          }}
        >
          <span style={{ fontSize: '14px' }}>🧠</span>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 800,
              color: cyan,
              letterSpacing: '1.6px',
              textTransform: 'uppercase',
            }}
          >
            {data.coverBadge}
          </span>
        </div>
      ) : null}

      {renderNeonHeadlineBlock(headline, cyan, isDesktop)}

      {subtitle ? (
        <p
          style={{
            margin: isDesktop ? '0 0 14px' : '0 0 10px',
            fontSize: isDesktop ? 15 : 14,
            lineHeight: isDesktop ? 1.45 : 1.5,
            fontWeight: 500,
            animation: isDesktop
              ? 'entrarDerecha 0.7s cubic-bezier(0.22,1,0.36,1) 0.42s both'
              : 'subirFade 0.7s ease 0.6s both',
          }}
        >
          {splitSubtitleWithHighlights(subtitle, subtitleKeys, cyan)}
        </p>
      ) : null}

      {data.coverBenefits ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: isDesktop ? '8px' : '8px',
            margin: isDesktop ? '0 0 14px' : '0 0 10px',
            animation: 'subirFade 0.7s ease 0.68s both',
          }}
        >
          {data.coverBenefits.map((b) => (
            <div
              key={b.titulo}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: isDesktop ? '10px' : '12px',
              }}
            >
              <div
                style={{
                  width: isDesktop ? 34 : 40,
                  height: isDesktop ? 34 : 40,
                  borderRadius: '50%',
                  border: `1.5px solid ${cyan}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isDesktop ? '14px' : '16px',
                  flexShrink: 0,
                  background: 'rgba(0,229,255,0.07)',
                }}
              >
                {b.icono}
              </div>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: isDesktop ? 12 : 11,
                    fontWeight: 800,
                    color: '#fff',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  {b.titulo}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.35,
                  }}
                >
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div
        className={`cover-neon-cta-rainbow-outer${isDesktop ? ' cover-neon-cta-rainbow-outer--desktop' : ''}`}
        style={{
          width: isDesktop ? 'max-content' : '100%',
          maxWidth: '100%',
          alignSelf: isDesktop ? 'flex-start' : 'stretch',
          boxSizing: 'border-box',
          display: isDesktop ? 'inline-flex' : 'block',
          minWidth: 0,
        }}
      >
        <button
          type="button"
          className="cover-neon-cta-rainbow-inner"
          onClick={handleStartClick}
          style={btnNeonBase}
          onMouseOver={onBtnOver}
          onMouseOut={onBtnOut}
        >
          <span
            style={{
              color: '#ffffff',
              fontSize: isDesktop ? 12 : 11,
              fontWeight: 900,
              letterSpacing: '2.2px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              flex: isDesktop ? '0 0 auto' : '1 1 auto',
              minWidth: 0,
              textAlign: 'left',
            }}
          >
            {ctaLabel}
          </span>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <CtaArrow strokeColor="#000000" />
          </span>
        </button>
      </div>

      {data.coverFirma ? (
        <p
          style={{
            fontSize: 12,
            color: 'rgba(255,255,255,0.85)',
            marginTop: isDesktop ? 14 : 10,
            marginBottom: 0,
            fontStyle: 'italic',
            textAlign: 'center',
            alignSelf: 'center',
            maxWidth: 440,
            lineHeight: 1.45,
            animation: 'subirFade 0.7s ease 0.95s both',
          }}
        >
          <span style={{ color: cyan }}>❤️</span>{' '}
          <span style={{ color: 'rgba(255,255,255,0.88)' }}>{data.coverFirma}</span>
        </p>
      ) : null}

      <div
        style={{
          marginTop: isDesktop ? 14 : 10,
          paddingTop: isDesktop ? 10 : 8,
          borderTop: '1px solid rgba(255,255,255,0.12)',
          display: 'flex',
          flexDirection: isDesktop ? 'row' : 'column',
          gap: isDesktop ? 14 : 8,
          alignItems: isDesktop ? 'flex-start' : 'stretch',
          justifyContent: 'space-between',
          animation: 'subirFade 0.7s ease 1s both',
        }}
      >
        <div
          style={{
            flex: '1 1 auto',
            minWidth: 0,
            display: 'flex',
            gap: 8,
            alignItems: 'flex-start',
          }}
        >
          <span style={{ fontSize: 14, flexShrink: 0, opacity: 0.75 }} aria-hidden>
            🛡️
          </span>
          <p
            style={{
              margin: 0,
              fontSize: 9,
              color: 'rgba(255,255,255,0.38)',
              lineHeight: 1.45,
            }}
          >
            {legal}
          </p>
        </div>
        <div
          style={{
            textAlign: isDesktop ? 'right' : 'center',
            flexShrink: 0,
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              color: '#fff',
              fontSize: isDesktop ? 22 : 20,
              lineHeight: 1.1,
            }}
          >
            Dr. Bello
          </p>
          <p
            style={{
              margin: '4px 0 0',
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: 'rgba(255,255,255,0.65)',
              textTransform: 'uppercase',
            }}
          >
            Medicina funcional
          </p>
        </div>
      </div>
    </div>
  )
}

/** Degradado solo en el borde derecho del panel foto: menos “corte” sobre el sujeto. */
const OVERLAY_DESKTOP = `linear-gradient(to right,
  rgba(15,123,94,0) 0%,
  rgba(15,123,94,0.02) 52%,
  rgba(15,123,94,0.10) 72%,
  rgba(15,123,94,0.28) 86%,
  rgba(15,123,94,0.52) 100%)`

const COVER_CSS = `
  @keyframes flotar {
    0%   { transform: translateY(0px); }
    50%  { transform: translateY(-10px); }
    100% { transform: translateY(0px); }
  }

  @keyframes entrarDerecha {
    from {
      opacity: 0;
      transform: translateX(50px);
      filter: blur(4px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
      filter: blur(0px);
    }
  }

  @keyframes subirFade {
    from {
      opacity: 0;
      transform: translateY(24px);
      filter: blur(3px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
      filter: blur(0px);
    }
  }

  @keyframes pulsarBoton {
    0%   { box-shadow: 0 0 0 0 rgba(255,255,255,0.5); }
    70%  { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
    100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
  }

  @keyframes pulsarBotonCyan {
    0%   { box-shadow: 0 0 0 0 rgba(0,229,255,0.45); }
    70%  { box-shadow: 0 0 0 14px rgba(0,229,255,0); }
    100% { box-shadow: 0 0 0 0 rgba(0,229,255,0); }
  }

  @keyframes revelarFoto {
    from {
      opacity: 0;
      transform: scale(1.06);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes mgPulsar {
    0%   { opacity: 0.07; letter-spacing: -8px; }
    50%  { opacity: 0.13; letter-spacing: -4px; }
    100% { opacity: 0.07; letter-spacing: -8px; }
  }

  @keyframes lineaCrecer {
    from { width: 0%; opacity: 0; }
    to   { width: 60px; opacity: 1; }
  }

  @keyframes particula1 {
    0%   { transform: translateY(0px) translateX(0px); opacity: 0.15; }
    33%  { transform: translateY(-18px) translateX(8px); opacity: 0.25; }
    66%  { transform: translateY(-8px) translateX(-6px); opacity: 0.18; }
    100% { transform: translateY(0px) translateX(0px); opacity: 0.15; }
  }
  @keyframes particula2 {
    0%   { transform: translateY(0px) translateX(0px); opacity: 0.1; }
    40%  { transform: translateY(14px) translateX(-10px); opacity: 0.22; }
    80%  { transform: translateY(-6px) translateX(4px); opacity: 0.14; }
    100% { transform: translateY(0px) translateX(0px); opacity: 0.1; }
  }
  @keyframes particula3 {
    0%   { transform: translateY(0px) scale(1); opacity: 0.12; }
    50%  { transform: translateY(-22px) scale(1.3); opacity: 0.2; }
    100% { transform: translateY(0px) scale(1); opacity: 0.12; }
  }

  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes gradienteAnimar {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes rayoLuz1 {
    0%   { transform: translateX(-100%) rotate(25deg); opacity: 0; }
    15%  { opacity: 0.07; }
    85%  { opacity: 0.07; }
    100% { transform: translateX(300%) rotate(25deg); opacity: 0; }
  }

  @keyframes rayoLuz2 {
    0%   { transform: translateX(-100%) rotate(25deg); opacity: 0; }
    15%  { opacity: 0.04; }
    85%  { opacity: 0.04; }
    100% { transform: translateX(300%) rotate(25deg); opacity: 0; }
  }

  @keyframes rayoLuz3 {
    0%   { transform: translateX(-100%) rotate(25deg); opacity: 0; }
    15%  { opacity: 0.05; }
    85%  { opacity: 0.05; }
    100% { transform: translateX(300%) rotate(25deg); opacity: 0; }
  }

  @keyframes beamsOverlayPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.92; }
  }

  /* CTA magnesio: contenedor = borde arcoíris animado; botón interior = negro sólido. */
  .cover-neon-cta-rainbow-outer {
    border-radius: 999px;
    padding: 3px;
    background: linear-gradient(
      45deg,
      #fb0094,
      #a000ff,
      #0000ff,
      #00c8ff,
      #00ff88,
      #ffff00,
      #ff6600,
      #ff0000,
      #fb0094,
      #0000ff,
      #00ffcc,
      #ff00aa
    );
    background-size: 400% 400%;
    animation: rainbowCtaBorder 20s linear infinite;
    box-shadow:
      0 0 22px rgba(0, 200, 255, 0.14),
      0 0 38px rgba(251, 0, 148, 0.1);
  }
  .cover-neon-cta-rainbow-outer--desktop {
    box-shadow:
      0 0 16px rgba(0, 180, 220, 0.1),
      0 0 28px rgba(251, 0, 148, 0.07);
  }
  button.cover-neon-cta-rainbow-inner {
    border: none !important;
    border-radius: 999px;
    box-sizing: border-box;
  }

  @keyframes rainbowCtaBorder {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; }
    .cover-neon-cta-rainbow-outer,
    .cover-neon-cta-rainbow-outer--desktop {
      animation: none !important;
    }
  }
`

const COVER_STYLES = (
  <style dangerouslySetInnerHTML={{ __html: COVER_CSS }} suppressHydrationWarning />
)

function CtaArrow({ strokeColor }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke={strokeColor}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

/** CTA con borde arcoíris animado (mismo bloque que portada magnesio). */
function CoverRainbowCtaButton({ isDesktop, onClick, label = 'Iniciar test' }) {
  const btnNeonGlow = isDesktop
    ? 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 22px rgba(251, 0, 148, 0.12), 0 0 36px rgba(0, 100, 200, 0.07), 0 10px 32px rgba(0,0,0,0.5)'
    : 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px rgba(251, 0, 148, 0.22), 0 0 60px rgba(0, 80, 255, 0.12), 0 10px 36px rgba(0,0,0,0.45)'

  const btnNeonBase = {
    border: 'none',
    background: '#000000',
    color: '#ffffff',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    touchAction: 'manipulation',
    position: 'relative',
    zIndex: 10,
    overflow: 'visible',
    boxShadow: btnNeonGlow,
    width: isDesktop ? 'max-content' : '100%',
    maxWidth: '100%',
    justifyContent: isDesktop ? 'flex-start' : 'space-between',
    padding: isDesktop ? '14px 18px 14px 26px' : '14px 16px 14px 20px',
    animation: 'subirFade 0.7s ease 0.78s both',
  }

  const onBtnOver = (e) => {
    e.currentTarget.style.background = '#141416'
    e.currentTarget.style.boxShadow = isDesktop
      ? 'inset 0 1px 0 rgba(255,255,255,0.1), 0 0 30px rgba(251, 0, 148, 0.16), 0 0 44px rgba(0, 120, 255, 0.1), 0 12px 36px rgba(0,0,0,0.52)'
      : 'inset 0 1px 0 rgba(255,255,255,0.1), 0 0 48px rgba(251, 0, 148, 0.28), 0 0 72px rgba(0, 120, 255, 0.18), 0 14px 40px rgba(0,0,0,0.5)'
    e.currentTarget.style.transform = 'scale(1.02)'
    e.currentTarget.style.transition = 'all 0.2s ease'
  }
  const onBtnOut = (e) => {
    e.currentTarget.style.background = '#000000'
    e.currentTarget.style.boxShadow = btnNeonGlow
    e.currentTarget.style.transform = 'scale(1)'
    e.currentTarget.style.transition = 'all 0.2s ease'
  }

  return (
    <div
      className={`cover-neon-cta-rainbow-outer${isDesktop ? ' cover-neon-cta-rainbow-outer--desktop' : ''}`}
      style={{
        width: isDesktop ? 'max-content' : '100%',
        maxWidth: '100%',
        alignSelf: isDesktop ? 'flex-start' : 'stretch',
        boxSizing: 'border-box',
        display: isDesktop ? 'inline-flex' : 'block',
        minWidth: 0,
      }}
    >
      <button
        type="button"
        className="cover-neon-cta-rainbow-inner"
        onClick={onClick}
        style={btnNeonBase}
        onMouseOver={onBtnOver}
        onMouseOut={onBtnOut}
      >
        <span
          style={{
            color: '#ffffff',
            fontSize: isDesktop ? 12 : 11,
            fontWeight: 900,
            letterSpacing: '2.2px',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            flex: isDesktop ? '0 0 auto' : '1 1 auto',
            minWidth: 0,
            textAlign: 'left',
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <CtaArrow strokeColor="#000000" />
        </span>
      </button>
    </div>
  )
}

function CoverLogoBlock({ src, alt, isNeonDark, alignSelf, maxHeight }) {
  if (!src) return null
  return (
    <div
      style={{
        marginBottom: '20px',
        alignSelf,
        animation: 'subirFade 0.7s ease 0.32s both',
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          display: 'block',
          height: 'auto',
          width: 'auto',
          maxHeight,
          maxWidth: 'min(360px, 90vw)',
          objectFit: 'contain',
          ...(isNeonDark
            ? {
                borderRadius: 0,
                boxShadow: 'none',
              }
            : {
                borderRadius: '50%',
                boxShadow: '0 2px 14px rgba(0,0,0,0.18)',
              }),
        }}
      />
    </div>
  )
}

const PARTICLES = [
  { w: 7, h: 7, top: '12%', left: '18%', anim: 'particula1', dur: '5s', delay: '0s' },
  { w: 4, h: 4, top: '68%', left: '12%', anim: 'particula2', dur: '6s', delay: '0.6s' },
  { w: 9, h: 9, top: '38%', left: '78%', anim: 'particula3', dur: '4.5s', delay: '1s' },
  { w: 3, h: 3, top: '22%', left: '62%', anim: 'particula1', dur: '5.5s', delay: '0.3s' },
  { w: 6, h: 6, top: '78%', left: '68%', anim: 'particula2', dur: '4.8s', delay: '1.4s' },
  { w: 4, h: 4, top: '52%', left: '38%', anim: 'particula3', dur: '6.2s', delay: '0.8s' },
  { w: 8, h: 8, top: '8%', left: '48%', anim: 'particula1', dur: '5.8s', delay: '2s' },
  { w: 3, h: 3, top: '88%', left: '28%', anim: 'particula2', dur: '4.2s', delay: '1.7s' },
  { w: 5, h: 5, top: '45%', left: '88%', anim: 'particula3', dur: '5.3s', delay: '0.4s' },
  { w: 4, h: 4, top: '30%', left: '5%', anim: 'particula1', dur: '6.5s', delay: '1.2s' },
]

function PanelRayosDeLuz({ neon }) {
  const a = neon ? 'rgba(0,229,255,0.09)' : 'rgba(255,255,255,0.06)'
  const b = neon ? 'rgba(0,229,255,0.055)' : 'rgba(255,255,255,0.04)'
  const c = neon ? 'rgba(0,229,255,0.07)' : 'rgba(255,255,255,0.05)'
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '40%',
          height: '160%',
          background: a,
          animation: 'rayoLuz1 7s ease-in-out 0s infinite',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '18%',
          height: '160%',
          background: b,
          animation: 'rayoLuz2 7s ease-in-out 1.2s infinite',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '10%',
          height: '160%',
          background: c,
          animation: 'rayoLuz3 7s ease-in-out 2.8s infinite',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

export default function TestCover({ data, onStart, onIniciar }) {
  const [isMobile, setIsMobile] = useState(true)
  const [saliendo, setSaliendo] = useState(false)

  useLayoutEffect(() => {
    const check = () => setIsMobile(readIsMobileCover())
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleClick = onIniciar ?? onStart ?? (() => {})

  /** Sin demora: `setTimeout` previo impedía el cambio de pantalla en algunos entornos (Safari / ahorro energía). */
  const handleStartClick = () => {
    handleClick()
    setSaliendo(true)
  }

  const coverImgMobile =
    data.coverImagen != null && data.coverImagen !== ''
      ? data.coverImagen
      : data.coverFoto || ''
  const headline = data.coverTitulo ?? data.titulo ?? ''
  const legal = data.coverLegal ?? DEFAULT_LEGAL

  const desktopCoverImg =
    data.coverImagen != null && data.coverImagen !== ''
      ? data.coverImagen
      : data.coverFoto || ''

  const coverVideoSrc =
    typeof data.coverVideo === 'string' && data.coverVideo.trim() !== ''
      ? data.coverVideo.trim()
      : null
  const showCoverVideo = Boolean(coverVideoSrc) || data.id === 'magnesio'

  const coverLogoSrc =
    typeof data.coverLogo === 'string' && data.coverLogo.trim() !== ''
      ? data.coverLogo.trim()
      : null
  const coverLogoAlt =
    typeof data.coverLogoAlt === 'string' && data.coverLogoAlt.trim() !== ''
      ? data.coverLogoAlt.trim()
      : 'Logo'

  const btnMobile = {
    border: '2px solid rgba(255,255,255,0.85)',
    background: 'transparent',
    borderRadius: '50px',
    padding: '13px 12px 13px 18px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    justifyContent: 'space-between',
    cursor: 'pointer',
    transition: 'background 0.2s',
    touchAction: 'manipulation',
    position: 'relative',
    zIndex: 10,
    alignSelf: 'stretch',
  }

  const btnLabel = {
    color: '#fff',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '1.6px',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'left',
  }

  const btnCircle = {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }

  const color = data.colorPrimario || '#5B3FBF'
  const colorSecundario = data.colorSecundario ?? color

  const isNeonDarkCover = data.coverTheme === 'neon-dark'
  const coverSolidCta = Boolean(data.coverSolidCta)
  const coverRainbowCta = Boolean(data.coverRainbowCta)
  const solidCtaStyle = isNeonDarkCover || coverSolidCta
  const CYAN = data.coverAcento ?? '#00E5FF'
  const NAVY = data.coverFondo ?? '#050A1A'
  const ctaRingColor = isNeonDarkCover
    ? CYAN
    : data.coverAcento ?? '#00E5FF'
  /** Mismo brillo cyan que magnesio en portadas con CTA sólida (no neon). */
  const ctaMobileBoxShadow =
    '0 0 22px rgba(0,229,255,0.38), 0 8px 28px rgba(0,0,0,0.28)'
  const ctaDesktopBoxShadow =
    '0 0 22px rgba(0,229,255,0.35), 0 8px 28px rgba(0,0,0,0.25)'
  const ctaTextOnWhite = isNeonDarkCover ? NAVY : data.colorPrimario ?? '#1A3A5C'
  const mobileFloatedLogo = Boolean(
    coverLogoSrc && (isNeonDarkCover || coverSolidCta)
  )
  const hideDrBelloWordmark = Boolean(
    coverLogoSrc && (isNeonDarkCover || coverSolidCta)
  )
  const overlayDesktopCover = isNeonDarkCover
    ? `linear-gradient(to right,
  rgba(5,10,26,0) 0%,
  rgba(0,229,255,0.04) 45%,
  rgba(0,229,255,0.11) 68%,
  rgba(5,10,26,0.38) 82%,
  rgba(5,10,26,0.82) 100%)`
    : OVERLAY_DESKTOP

  const panelBgGradient = isNeonDarkCover
    ? REF_PANEL_BG
    : `linear-gradient(
  135deg,
  ${color} 0%,
  ${colorSecundario} 35%,
  #0D8F6C 60%,
  ${color} 80%,
  ${colorSecundario} 100%
)`

  const overlayPhotoBottom = isNeonDarkCover
    ? `linear-gradient(to bottom, transparent 55%, ${REF_PANEL_BG} 100%)`
    : `linear-gradient(to bottom, transparent 60%, ${color} 100%)`

  const mobileRootBg = isNeonDarkCover ? REF_PANEL_BG : color

  const neonTextPanelSurface = isNeonDarkCover
    ? {
        background: REF_PANEL_BG,
        backgroundSize: 'auto',
        animation: 'none',
      }
    : {
        background: panelBgGradient,
        backgroundSize: '300% 300%',
        animation: 'gradienteAnimar 8s ease infinite',
      }
  const wmColor = isNeonDarkCover
    ? 'rgba(0,229,255,0.14)'
    : 'rgba(255,255,255,0.18)'
  const wmColorDesktop = isNeonDarkCover
    ? 'rgba(0,229,255,0.12)'
    : 'rgba(255,255,255,0.1)'
  const particleBg = isNeonDarkCover
    ? 'rgba(0,229,255,0.2)'
    : 'rgba(255,255,255,0.15)'
  const lineAccent = isNeonDarkCover
    ? 'linear-gradient(90deg, transparent, rgba(0,229,255,0.85), transparent)'
    : 'rgba(255,255,255,0.6)'

  const desktopBtnAnim =
    'subirFade 0.7s ease 0.7s both, pulsarBoton 2.5s ease 2s infinite'
  const desktopBtnAnimNeon =
    'subirFade 0.7s ease 0.7s both, pulsarBotonCyan 2.5s ease 2s infinite'

  const mobileBtnAnim =
    solidCtaStyle && isNeonDarkCover
      ? 'subirFade 0.7s ease 0.8s both, pulsarBotonCyan 2.5s ease 2.2s infinite'
      : solidCtaStyle
        ? 'subirFade 0.7s ease 0.8s both, pulsarBoton 2.5s ease 2.2s infinite'
        : isNeonDarkCover
          ? 'subirFade 0.7s ease 0.8s both, pulsarBotonCyan 2.5s ease 2.2s infinite'
          : 'subirFade 0.7s ease 0.8s both, pulsarBoton 2.5s ease 2.2s infinite'

  const renderHeadline = () => {
    const h = headline
    const r = data.coverTituloResaltado
    if (!h) return null
    if (!r || !h.includes(r)) return h
    const idx = h.indexOf(r)
    const highlightStyle = isNeonDarkCover
      ? { color: CYAN, textShadow: '0 0 20px rgba(0,229,255,0.45)' }
      : { color: '#d1fae5' }
    return (
      <>
        {h.slice(0, idx)}
        <span style={highlightStyle}>{r}</span>
        {h.slice(idx + r.length)}
      </>
    )
  }

  const btnMobileCover = solidCtaStyle
    ? {
        ...btnMobile,
        border: `2px solid ${ctaRingColor}`,
        background: '#ffffff',
        boxShadow: ctaMobileBoxShadow,
      }
    : btnMobile

  const btnLabelCover = solidCtaStyle
    ? { ...btnLabel, color: ctaTextOnWhite }
    : btnLabel

  const btnCircleCover = solidCtaStyle
    ? { ...btnCircle, background: ctaRingColor }
    : btnCircle

  const ctaArrowStroke = solidCtaStyle ? '#ffffff' : data.colorPrimario ?? color

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10
    const y = (e.clientY / window.innerHeight - 0.5) * 6
    const foto = document.getElementById('cover-foto')
    if (foto) {
      foto.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`
    }
  }

  if (isMobile) {
    return (
      <>
        {COVER_STYLES}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            width: '100%',
            maxWidth: '100%',
            overflowX: 'hidden',
            overflowY: 'auto',
            position: 'relative',
            background: mobileRootBg,
            opacity: saliendo ? 0 : 1,
            transition: 'opacity 0.4s ease',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              position: 'relative',
              flexShrink: 0,
              overflow: 'visible',
              zIndex: 1,
            }}
          >
            <div
              style={{
                height: '55vh',
                position: 'relative',
                clipPath: 'polygon(0 0, 100% 0, 100% 88%, 0 100%)',
                overflow: 'hidden',
              }}
            >
              {showCoverVideo ? (
                <MagnesioCoverVideo
                  videoSrc={coverVideoSrc || undefined}
                  objectPosition="center top"
                  audioControlCorner="top-right"
                />
              ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: coverImgMobile
                    ? `url(${coverImgMobile})`
                    : undefined,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center top',
                  backgroundColor: '#222',
                  animation: 'revelarFoto 1s ease forwards',
                }}
              />
              )}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: overlayPhotoBottom,
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />
            </div>
            {data.id === 'magnesio' ? (
            <div
              style={{
                position: 'absolute',
                bottom: '-30px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 30,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
              aria-hidden
            >
              <div style={{ pointerEvents: 'none' }}>
                <span
                  style={{
                    fontSize: '110px',
                    fontWeight: '900',
                    fontStyle: 'italic',
                    color: wmColor,
                    letterSpacing: '-4px',
                    display: 'block',
                    lineHeight: '1',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    animation:
                      'flotar 4s ease-in-out infinite, mgPulsar 5s ease-in-out 1s infinite',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Mg
                </span>
              </div>
            </div>
            ) : null}
          </div>

          {mobileFloatedLogo ? (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 'min(54vh, calc(55vh - 8px))',
                transform: 'translate(-50%, -50%)',
                zIndex: 60,
                lineHeight: 0,
                pointerEvents: 'none',
                width: 'min(92vw, 380px)',
                maxWidth: '100%',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img
                src={coverLogoSrc}
                alt={coverLogoAlt || 'Logo'}
                style={{
                  display: 'block',
                  margin: 0,
                  maxHeight: 'min(176px, 32vh)',
                  width: 'auto',
                  height: 'auto',
                  maxWidth: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>
          ) : null}

          <div
            style={{
              ...(mobileFloatedLogo
                ? { flex: '0 0 auto' }
                : { flex: 1, minHeight: 0 }),
              ...neonTextPanelSurface,
              padding:
              mobileFloatedLogo
                ? '0 max(14px, 5vw) max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))'
                : isNeonDarkCover
                  ? '10px max(14px, 5vw) 16px'
                  : '56px max(20px, 5vw) 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              textAlign: 'center',
              position: 'relative',
              zIndex: 2,
              overflowX: 'hidden',
              overflowY: 'visible',
              boxSizing: 'border-box',
            }}
          >
            {isNeonDarkCover ? (
              <MagnesioBeamsBackground intensity="medium" />
            ) : null}
            <PanelRayosDeLuz neon={isNeonDarkCover} />
            {isNeonDarkCover ? (
              <NeonMedicalTextColumn
                variant="mobile"
                mobileLogoFloated={Boolean(isNeonDarkCover && coverLogoSrc)}
                data={data}
                headline={headline}
                legal={legal}
                coverLogoSrc={coverLogoSrc}
                coverLogoAlt={coverLogoAlt}
                handleStartClick={handleStartClick}
                cyan={CYAN}
              />
            ) : (
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%',
                minWidth: 0,
                maxWidth: '100%',
                boxSizing: 'border-box',
                ...(hideDrBelloWordmark
                  ? { paddingTop: 'clamp(56px, 16vw, 96px)' }
                  : {}),
              }}
            >
            {!hideDrBelloWordmark ? (
              <>
            <CoverLogoBlock
              src={coverLogoSrc}
              alt={coverLogoAlt}
              isNeonDark={isNeonDarkCover}
              alignSelf="center"
              maxHeight={104}
            />
            <h1
              style={{
                fontFamily: 'inherit',
                fontSize: '28px',
                fontWeight: '800',
                fontStyle: 'italic',
                color: '#fff',
                letterSpacing: '-0.5px',
                margin: '0 0 0',
                animation: 'subirFade 0.7s ease 0.5s both',
              }}
            >
              <span style={{ fontWeight: '400', fontStyle: 'italic' }}>
                Dr.{' '}
              </span>
              <span style={{ fontWeight: '800', fontStyle: 'italic' }}>
                Bello
              </span>
            </h1>
            <div
              style={{
                height: '2px',
                width: '40px',
                background: lineAccent,
                borderRadius: '2px',
                margin: '10px auto 16px',
                animation: 'lineaCrecer 0.6s ease 1s both',
              }}
            />
              </>
            ) : null}
            {data.coverBadge && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '99px',
                  padding: '6px 14px',
                  marginBottom: '16px',
                  alignSelf: 'flex-start',
                }}
              >
                <span style={{ fontSize: '13px' }}>🧠</span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: '800',
                    color: '#fff',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                  }}
                >
                  {data.coverBadge}
                </span>
              </div>
            )}
            <p
              style={{
                fontSize: '18px',
                fontWeight: '700',
                color: '#fff',
                lineHeight: 1.3,
                maxWidth: '100%',
                width: '100%',
                margin: '0 0 32px',
                animation: 'subirFade 0.7s ease 0.65s both',
                boxSizing: 'border-box',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              {renderHeadline()}
            </p>
            {data.coverBenefits && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  margin: '0 0 24px',
                  animation: 'subirFade 0.7s ease 0.7s both',
                }}
              >
                {data.coverBenefits.map((b) => (
                  <div
                    key={b.titulo}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        border: '1.5px solid rgba(255,255,255,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '15px',
                        flexShrink: 0,
                        background: 'rgba(255,255,255,0.08)',
                      }}
                    >
                      {b.icono}
                    </div>
                    <div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '12px',
                          fontWeight: '800',
                          color: '#fff',
                        }}
                      >
                        {b.titulo}
                      </p>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '11px',
                          color: 'rgba(255,255,255,0.55)',
                        }}
                      >
                        {b.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {coverRainbowCta ? (
              <CoverRainbowCtaButton
                isDesktop={false}
                onClick={handleStartClick}
                label={data.coverCtaLabel ?? 'Iniciar test'}
              />
            ) : (
            <button
              type="button"
              onClick={handleStartClick}
              style={{
                ...btnMobileCover,
                animation: mobileBtnAnim,
              }}
              onMouseOver={(e) => {
                if (solidCtaStyle) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.94)'
                  e.currentTarget.style.boxShadow = isNeonDarkCover
                    ? '0 0 28px rgba(0,229,255,0.5), 0 8px 32px rgba(0,0,0,0.22)'
                    : '0 0 28px rgba(0,229,255,0.48), 0 8px 32px rgba(0,0,0,0.2)'
                } else {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.12)'
                }
              }}
              onMouseOut={(e) => {
                if (solidCtaStyle) {
                  e.currentTarget.style.background = '#ffffff'
                  e.currentTarget.style.boxShadow = ctaMobileBoxShadow
                } else {
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              <span style={btnLabelCover}>Iniciar test</span>
              <span style={btnCircleCover}>
                <CtaArrow strokeColor={ctaArrowStroke} />
              </span>
            </button>
            )}
            {data.coverFirma && (
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.6)',
                  marginTop: '20px',
                  marginBottom: '6px',
                  fontStyle: 'italic',
                  animation: 'subirFade 0.7s ease 1s both',
                }}
              >
                ❤️ {data.coverFirma}
              </p>
            )}
            <p
              style={{
                fontSize: '10px',
                color: 'rgba(255,255,255,0.35)',
                lineHeight: 1.5,
                marginTop: '6px',
                animation: 'subirFade 0.7s ease 1s both',
                maxWidth: '100%',
                width: '100%',
                textAlign: 'center',
                marginBottom: 0,
                boxSizing: 'border-box',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                hyphens: 'auto',
              }}
            >
              {legal}
            </p>
            </div>
            )}
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {COVER_STYLES}
      <div
        className="cover-desktop-split"
        onMouseMove={handleMouseMove}
        style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          flexDirection: 'row',
          overflow: 'hidden',
          position: 'relative',
          opacity: saliendo ? 0 : 1,
          transition: 'opacity 0.4s ease',
        }}
      >
        <div
          id="cover-foto"
          style={{
            width: '50%',
            minWidth: '50%',
            maxWidth: '50%',
            height: '100%',
            flexShrink: 0,
            flexGrow: 0,
            position: 'relative',
            overflow: 'hidden',
            backgroundImage:
              !showCoverVideo && desktopCoverImg
                ? `url(${desktopCoverImg})`
                : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundColor: showCoverVideo ? '#222' : undefined,
            animation: 'revelarFoto 1.2s ease forwards',
          }}
        >
          {showCoverVideo ? (
            <MagnesioCoverVideo
              videoSrc={coverVideoSrc || undefined}
              objectPosition="center center"
            />
          ) : null}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: overlayDesktopCover,
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        </div>

        <div
          style={{
            width: '50%',
            minWidth: '50%',
            maxWidth: '50%',
            height: '100%',
            flexShrink: 0,
            flexGrow: 0,
            ...neonTextPanelSurface,
            display: 'flex',
            flexDirection: 'column',
            justifyContent:
              isNeonDarkCover || hideDrBelloWordmark ? 'flex-start' : 'center',
            padding:
              isNeonDarkCover || hideDrBelloWordmark
                ? '10px 40px 20px'
                : '0 56px',
            position: 'relative',
            zIndex: 5,
            overflow: 'hidden',
          }}
        >
          {isNeonDarkCover ? (
            <MagnesioBeamsBackground intensity="strong" />
          ) : null}
          <PanelRayosDeLuz neon={isNeonDarkCover} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            {PARTICLES.map((p, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: `${p.w}px`,
                  height: `${p.h}px`,
                  borderRadius: '50%',
                  background: particleBg,
                  top: p.top,
                  left: p.left,
                  animation: `${p.anim} ${p.dur} ease-in-out ${p.delay} infinite`,
                  pointerEvents: 'none',
                }}
              />
            ))}
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 20,
              pointerEvents: 'auto',
            }}
          >
          {isNeonDarkCover ? (
            <NeonMedicalTextColumn
              variant="desktop"
              data={data}
              headline={headline}
              legal={legal}
              coverLogoSrc={coverLogoSrc}
              coverLogoAlt={coverLogoAlt}
              handleStartClick={handleStartClick}
              cyan={CYAN}
            />
          ) : (
          <>
          <CoverLogoBlock
            src={coverLogoSrc}
            alt={coverLogoAlt}
            isNeonDark={isNeonDarkCover}
            alignSelf="flex-start"
            maxHeight={120}
          />
          {!hideDrBelloWordmark ? (
          <>
          <h1
            style={{
              fontSize: '48px',
              fontWeight: '800',
              fontStyle: 'italic',
              letterSpacing: '-1px',
              color: '#fff',
              marginBottom: '0',
              lineHeight: '1',
              animation:
                'entrarDerecha 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s both',
            }}
          >
            <span style={{ fontWeight: '400', fontStyle: 'italic' }}>Dr. </span>
            <span style={{ fontWeight: '800', fontStyle: 'italic' }}>Bello</span>
          </h1>
          <div
            style={{
              height: '3px',
              width: '60px',
              background: lineAccent,
              borderRadius: '2px',
              marginBottom: '20px',
              animation: 'lineaCrecer 0.6s ease 0.9s both',
            }}
          />
          </>
          ) : null}
          {data.coverBadge && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '99px',
                padding: '6px 14px',
                marginBottom: '16px',
                alignSelf: 'flex-start',
              }}
            >
              <span style={{ fontSize: '13px' }}>🧠</span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: '800',
                  color: '#fff',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                }}
              >
                {data.coverBadge}
              </span>
            </div>
          )}
          <p
            style={{
              fontSize: '26px',
              fontWeight: '700',
              color: '#fff',
              lineHeight: '1.3',
              maxWidth: '360px',
              marginBottom: '36px',
              animation:
                'entrarDerecha 0.7s cubic-bezier(0.22,1,0.36,1) 0.5s both',
            }}
          >
            {renderHeadline()}
          </p>
          {data.coverBenefits && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                margin: '0 0 24px',
                animation: 'subirFade 0.7s ease 0.7s both',
              }}
            >
              {data.coverBenefits.map((b) => (
                <div
                  key={b.titulo}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: '1.5px solid rgba(255,255,255,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '15px',
                      flexShrink: 0,
                      background: 'rgba(255,255,255,0.08)',
                    }}
                  >
                    {b.icono}
                  </div>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '12px',
                        fontWeight: '800',
                        color: '#fff',
                      }}
                    >
                      {b.titulo}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.55)',
                      }}
                    >
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {coverRainbowCta ? (
            <CoverRainbowCtaButton
              isDesktop
              onClick={handleStartClick}
              label={data.coverCtaLabel ?? 'Iniciar test'}
            />
          ) : (
          <button
            type="button"
            onClick={handleStartClick}
            style={
              solidCtaStyle
                ? {
                    border: `2px solid ${ctaRingColor}`,
                    background: '#ffffff',
                    borderRadius: '50px',
                    padding: '13px 13px 13px 30px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    width: 'fit-content',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    animation:
                      isNeonDarkCover
                        ? desktopBtnAnimNeon
                        : desktopBtnAnim,
                    touchAction: 'manipulation',
                    position: 'relative',
                    zIndex: 10,
                    boxShadow: ctaDesktopBoxShadow,
                  }
                : {
                    border: '2px solid rgba(255,255,255,0.85)',
                    background: 'transparent',
                    borderRadius: '50px',
                    padding: '13px 13px 13px 30px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    width: 'fit-content',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    animation: desktopBtnAnim,
                    touchAction: 'manipulation',
                    position: 'relative',
                    zIndex: 10,
                  }
            }
            onMouseOver={(e) => {
              if (solidCtaStyle) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.95)'
                e.currentTarget.style.boxShadow = isNeonDarkCover
                  ? '0 0 30px rgba(0,229,255,0.55), 0 8px 32px rgba(0,0,0,0.2)'
                  : '0 0 30px rgba(0,229,255,0.5), 0 8px 32px rgba(0,0,0,0.2)'
                e.currentTarget.style.transform = 'scale(1.03)'
                e.currentTarget.style.transition = 'all 0.2s ease'
                e.currentTarget.style.animation = `${
                  isNeonDarkCover ? desktopBtnAnimNeon : desktopBtnAnim
                }, shimmer 2s linear infinite`
              } else {
                e.currentTarget.style.background =
                  'linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.32) 45%, rgba(255,255,255,0.14) 100%)'
                e.currentTarget.style.backgroundSize = '200% 100%'
                e.currentTarget.style.transform = 'scale(1.03)'
                e.currentTarget.style.transition = 'all 0.2s ease'
                e.currentTarget.style.animation = `${desktopBtnAnim}, shimmer 2s linear infinite`
              }
            }}
            onMouseOut={(e) => {
              if (solidCtaStyle) {
                e.currentTarget.style.background = '#ffffff'
                e.currentTarget.style.boxShadow = ctaDesktopBoxShadow
                e.currentTarget.style.backgroundSize = ''
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.animation = isNeonDarkCover
                  ? desktopBtnAnimNeon
                  : desktopBtnAnim
              } else {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.backgroundSize = ''
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.animation = desktopBtnAnim
              }
            }}
          >
            <span
              style={{
                color: solidCtaStyle ? ctaTextOnWhite : '#fff',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              Iniciar test
            </span>
            <span
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: solidCtaStyle ? ctaRingColor : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CtaArrow strokeColor={ctaArrowStroke} />
            </span>
          </button>
          )}

          {data.coverFirma && (
            <p
              style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.6)',
                marginTop: '20px',
                marginBottom: '6px',
                fontStyle: 'italic',
                animation: 'subirFade 0.7s ease 1s both',
                maxWidth: '320px',
              }}
            >
              ❤️ {data.coverFirma}
            </p>
          )}
          <p
            style={{
              fontSize: '10px',
              color: 'rgba(255,255,255,0.35)',
              lineHeight: 1.5,
              marginTop: '6px',
              animation: 'subirFade 0.7s ease 1s both',
              maxWidth: '320px',
            }}
          >
            {legal}
          </p>
          </>
          )}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
            pointerEvents: 'none',
            userSelect: 'none',
            lineHeight: '1',
            textAlign: 'center',
          }}
          aria-hidden
        >
          <div style={{ pointerEvents: 'none' }}>
            <span
              style={{
                fontSize: '220px',
                fontWeight: '900',
                fontStyle: 'italic',
                color: wmColorDesktop,
                letterSpacing: '-8px',
                display: 'block',
                lineHeight: '1',
                pointerEvents: 'none',
                animation:
                  'flotar 4s ease-in-out infinite, mgPulsar 5s ease-in-out infinite',
                transition: 'all 0.3s ease',
              }}
            >
              Mg
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
