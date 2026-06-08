'use client'

import { useEffect, useMemo, useState } from 'react'
import TestProgress from './TestProgress'

const TOTAL_FLUJO_MACRO = 5
const PASO_RESULTADO_INDEX = 4

function WaIcon20() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.56 4.14 1.539 5.878L.057 23.428a.5.5 0 0 0 .515.572l5.763-1.467A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.894a9.875 9.875 0 0 1-5.032-1.374l-.36-.214-3.733.951.98-3.635-.235-.374A9.866 9.866 0 0 1 2.106 12C2.106 6.535 6.535 2.106 12 2.106S21.894 6.535 21.894 12 17.465 21.894 12 21.894z" />
    </svg>
  )
}

function badgeForScore(pts) {
  if (pts >= 17) {
    return {
      emoji: '🔴',
      label: 'Prioritario',
      bg: '#FEE2E2',
      color: '#DC2626',
    }
  }
  if (pts >= 9) {
    return {
      emoji: '🟡',
      label: 'Atención',
      bg: '#FEF9C3',
      color: '#D97706',
    }
  }
  return {
    emoji: '🟢',
    label: 'Equilibrado',
    bg: '#DCFCE7',
    color: '#16A34A',
  }
}

function youtubeVideoId(url) {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) {
      return u.pathname.replace(/^\//, '').split('/')[0] || null
    }
    if (u.hostname.includes('youtube.com')) {
      const fromQuery = u.searchParams.get('v')
      if (fromQuery) return fromQuery
      const parts = u.pathname.split('/').filter(Boolean)
      const shortsIdx = parts.indexOf('shorts')
      if (shortsIdx >= 0 && parts[shortsIdx + 1]) return parts[shortsIdx + 1]
      const embedIdx = parts.indexOf('embed')
      if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1]
    }
  } catch {
    /* URL inválida */
  }
  const m = String(url).match(
    /(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/
  )
  return m ? m[1] : null
}

function sortVideos(videos) {
  if (!Array.isArray(videos)) return []
  return [...videos].sort((a, b) => {
    if (a.principal && !b.principal) return -1
    if (!a.principal && b.principal) return 1
    return 0
  })
}

const sectionLabelStyle = {
  fontSize: '10px',
  fontWeight: '800',
  color: '#9CA3AF',
  letterSpacing: '1.6px',
  textTransform: 'uppercase',
  margin: '0 0 14px',
}

function badgeFromCategoria(categoria) {
  const label = categoria.etiqueta ?? categoria.nivel
  if (!label || !categoria.color) return null

  const nivel = String(categoria.nivel ?? label).toLowerCase()
  let emoji = '🟢'
  if (nivel.includes('priorit')) emoji = '🔴'
  else if (nivel.includes('atenc')) emoji = '🟡'
  else if (nivel.includes('equilibr')) emoji = '🟠'

  return {
    emoji,
    label,
    bg: categoria.badgeBg ?? `${categoria.color}22`,
    color: categoria.color,
  }
}

export default function TestResult({
  puntajeTotal,
  categoria,
  onWhatsApp,
  data,
  correo: _correo,
  sexo: _sexo,
  onReset: _onReset,
}) {
  const [viewport, setViewport] = useState('mobile')

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      if (w >= 1440) setViewport('desktop')
      else if (w >= 768) setViewport('tablet')
      else setViewport('mobile')
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const isMobile = viewport === 'mobile'
  const isTablet = viewport === 'tablet'
  const isDesktop = viewport === 'desktop'

  const videosMostrar = useMemo(
    () =>
      sortVideos(data?.videos).filter(
        (v) =>
          v &&
          typeof v.title === 'string' &&
          v.title.trim() &&
          typeof v.url === 'string' &&
          v.url.trim() &&
          youtubeVideoId(v.url)
      ),
    [data?.videos]
  )

  if (!categoria) {
    return (
      <div
        style={{
          minHeight: '40vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#666',
          fontSize: '15px',
        }}
      >
        Preparando tu resultado…
      </div>
    )
  }

  const pts = Number(puntajeTotal) || 0
  const primario = data?.colorPrimario ?? '#0F7B5E'
  const secundario = data?.colorSecundario ?? primario
  const textoPrincipal = categoria.textoPrincipal ?? ''
  const recomendacion = categoria.recomendacion ?? ''
  const pasos = Array.isArray(categoria.pasosSiguientes)
    ? categoria.pasosSiguientes
    : []
  const pasosMostrar = pasos.slice(0, 3)
  const suplemento = data?.suplementoDestacado ?? null
  const badge = badgeFromCategoria(categoria) ?? badgeForScore(pts)

  const heroPadV = isMobile ? 28 : isTablet ? 40 : 52
  const heroPadH = isMobile ? 20 : isTablet ? 40 : 72
  const heroTitleSize = isMobile ? 22 : isTablet ? 28 : 34
  const heroSubtitleSize = isMobile ? 14 : 15
  const heroMaxTitle = isDesktop ? 560 : isTablet ? 520 : '100%'
  const contentPadX = isMobile ? 16 : isTablet ? 28 : 32
  const contentMaxW = isDesktop ? 640 : isTablet ? 560 : '100%'
  const cardPad = isMobile ? 20 : 24
  const heroRadius = isMobile ? 16 : 20
  const heroMarginH = isMobile ? 12 : isTablet ? 20 : 24

  return (
    <div
      style={{
        margin: '-22px -20px -26px -20px',
        width: 'calc(100% + 40px)',
        boxSizing: 'border-box',
        minHeight: '100vh',
        background: data?.colorResultadoFondo ?? '#F4F6F8',
        display: 'flex',
        flexDirection: 'column',
        ['--cta-glow']: `${primario}40`,
        ['--cta-glow-strong']: `${primario}66`,
      }}
    >
      <style>{`
        @keyframes entrarAbajo {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes entrarArriba {
          from { opacity: 0; transform: translateY(-16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes entrarEscala {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulsarCTA {
          0%, 100% { box-shadow: 0 6px 20px var(--cta-glow); }
          50% { box-shadow: 0 10px 28px var(--cta-glow-strong); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes pulsarCTA {
            0%, 100%, 50% { box-shadow: 0 4px 16px rgba(0,0,0,0.1); }
          }
        }
      `}</style>

      <div style={{ padding: '12px 16px 0', boxSizing: 'border-box' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            fontSize: '10px',
            fontWeight: '800',
            letterSpacing: '2px',
            color: '#9CA3AF',
            textTransform: 'uppercase',
            marginBottom: '8px',
            animation: 'entrarArriba 0.45s ease forwards',
          }}
        >
          Resultado del test
        </div>
        <TestProgress
          pasoActual={PASO_RESULTADO_INDEX}
          totalPasos={TOTAL_FLUJO_MACRO}
          colorPrimario={primario}
        />
      </div>

      <div
        style={{
          background: `linear-gradient(145deg, ${primario} 0%, ${secundario} 48%, ${primario} 100%)`,
          padding: `${heroPadV}px ${heroPadH}px`,
          textAlign: 'center',
          margin: `16px ${heroMarginH}px 0`,
          borderRadius: `${heroRadius}px`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
          animation: 'entrarEscala 0.55s ease 0.15s both',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: badge.bg,
            borderRadius: '999px',
            padding: '8px 18px',
            marginBottom: isMobile ? 16 : 20,
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}
        >
          <span style={{ fontSize: isMobile ? 13 : 14 }} aria-hidden>
            {badge.emoji}
          </span>
          <span
            style={{
              fontSize: isMobile ? 11 : 12,
              fontWeight: '800',
              color: badge.color,
              letterSpacing: '0.4px',
            }}
          >
            {badge.label}
          </span>
        </div>

        <h2
          style={{
            fontSize: `${heroTitleSize}px`,
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1.22,
            margin: '0 0 12px',
            maxWidth: heroMaxTitle,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {textoPrincipal}
        </h2>

        <p
          style={{
            fontSize: `${heroSubtitleSize}px`,
            color: 'rgba(255,255,255,0.88)',
            lineHeight: 1.65,
            margin: 0,
            maxWidth: isDesktop ? 480 : isTablet ? 440 : '100%',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {recomendacion}
        </p>
      </div>

      <div
        style={{
          maxWidth: contentMaxW,
          margin: '0 auto',
          padding: `${isMobile ? 20 : isTablet ? 28 : 32}px ${contentPadX} 40px`,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {pasosMostrar.length > 0 && (
          <div
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: `${cardPad}px`,
              marginBottom: 14,
              boxShadow: '0 2px 14px rgba(0,0,0,0.06)',
              animation: 'entrarAbajo 0.55s ease 0.35s both',
            }}
          >
            <p
              style={{
                fontSize: '10px',
                fontWeight: '800',
                color: '#9CA3AF',
                letterSpacing: '1.6px',
                textTransform: 'uppercase',
                margin: '0 0 14px',
              }}
            >
              Lo que tus respuestas confirman
            </p>
            {pasosMostrar.map((paso, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom:
                    i < pasosMostrar.length - 1 ? '12px' : '0',
                }}
              >
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: primario,
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                  aria-hidden
                >
                  ✓
                </div>
                <p
                  style={{
                    fontSize: isMobile ? 14 : 15,
                    color: '#1f2937',
                    margin: 0,
                    lineHeight: 1.55,
                  }}
                >
                  {paso}
                </p>
              </div>
            ))}
          </div>
        )}

        {suplemento && (
          <div
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: `${cardPad}px`,
              marginBottom: 14,
              boxShadow: '0 2px 14px rgba(0,0,0,0.06)',
              border: `2px solid ${primario}30`,
              animation: 'entrarAbajo 0.55s ease 0.48s both',
            }}
          >
            <p
              style={{
                fontSize: '10px',
                fontWeight: '800',
                color: '#9CA3AF',
                letterSpacing: '1.6px',
                textTransform: 'uppercase',
                margin: '0 0 12px',
              }}
            >
              Lo que el Dr. Bello recomienda para tu perfil
            </p>
            <p
              style={{
                fontSize: isMobile ? 17 : 18,
                fontWeight: '800',
                color: primario,
                margin: '0 0 8px',
                lineHeight: 1.25,
              }}
            >
              {suplemento.nombre}
            </p>
            <p
              style={{
                fontSize: isMobile ? 14 : 15,
                color: '#4b5563',
                lineHeight: 1.6,
                margin: '0 0 12px',
              }}
            >
              {suplemento.descripcion}
            </p>
            {suplemento.nota ? (
              <p
                style={{
                  fontSize: '12px',
                  color: '#9CA3AF',
                  fontStyle: 'italic',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                ⚕️ {suplemento.nota}
              </p>
            ) : null}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            animation: 'entrarAbajo 0.55s ease 0.62s both',
          }}
        >
          <button
            type="button"
            onClick={onWhatsApp}
            style={{
              background: primario,
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              padding: isMobile ? '16px 20px' : '17px 24px',
              fontSize: isMobile ? 14 : 15,
              fontWeight: '800',
              cursor: 'pointer',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              letterSpacing: '0.2px',
              animation: 'pulsarCTA 2.5s ease 1.4s infinite',
              transition: 'filter 0.2s ease, transform 0.2s ease',
              WebkitTapHighlightColor: 'transparent',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.filter = 'brightness(0.92)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.filter = 'brightness(1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Ver suplemento recomendado →
          </button>

          <button
            type="button"
            onClick={onWhatsApp}
            style={{
              background: 'transparent',
              color: '#25D366',
              border: '2px solid #25D366',
              borderRadius: '12px',
              padding: isMobile ? '14px 20px' : '15px 24px',
              fontSize: isMobile ? 14 : 15,
              fontWeight: '700',
              cursor: 'pointer',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition:
                'background 0.2s ease, transform 0.2s ease',
              WebkitTapHighlightColor: 'transparent',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(37, 211, 102, 0.08)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <WaIcon20 />
            Hablar con el Dr. Bello
          </button>
        </div>

        {videosMostrar.length > 0 && (
          <div
            style={{
              marginTop: 18,
              background: 'transparent',
              borderRadius: '16px',
              animation: 'entrarAbajo 0.55s ease 0.7s both',
            }}
          >
            <p style={sectionLabelStyle}>Aprende más con el Dr. Bello</p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                width: '100%',
              }}
            >
              {videosMostrar.map((video, i) => {
                const videoId = youtubeVideoId(video.url)
                const esPrincipal = Boolean(video.principal)
                const thumbW = 120
                const thumbH = 70
                return (
                  <a
                    key={`${videoId}-${i}`}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: '#ffffff',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                      textDecoration: 'none',
                      boxSizing: 'border-box',
                    }}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                      alt=""
                      width={thumbW}
                      height={thumbH}
                      style={{
                        width: `${thumbW}px`,
                        height: `${thumbH}px`,
                        borderRadius: '8px',
                        objectFit: 'cover',
                        flexShrink: 0,
                        display: 'block',
                      }}
                    />
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          alignSelf: 'flex-start',
                          padding: '3px 8px',
                          borderRadius: '999px',
                          background: `${primario}0F`,
                          border: `1px solid ${primario}33`,
                          fontSize: 9,
                          fontWeight: 800,
                          letterSpacing: '1.4px',
                          textTransform: 'uppercase',
                          color: primario,
                        }}
                      >
                        {esPrincipal ? (
                          <span aria-hidden>🎓</span>
                        ) : null}
                        <span>
                          {esPrincipal ? 'Clase gratuita' : 'Video relacionado'}
                        </span>
                      </span>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 800,
                          color: '#111827',
                          lineHeight: 1.35,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {video.title}
                      </div>
                      <span
                        style={{
                          marginTop: 2,
                          fontSize: 12,
                          fontWeight: 700,
                          color: primario,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <span aria-hidden>▶</span>
                        <span>Ver ahora →</span>
                      </span>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        )}

        <p
          style={{
            fontSize: '10px',
            color: '#C4C4C4',
            textAlign: 'center',
            lineHeight: 1.55,
            marginTop: isMobile ? 22 : 26,
            padding: '0 8px',
            animation: 'entrarAbajo 0.5s ease 0.85s both',
          }}
        >
          Resultado educativo. No constituye diagnóstico médico. Ante síntomas
          persistentes consulta a tu médico tratante.
        </p>
      </div>
    </div>
  )
}
