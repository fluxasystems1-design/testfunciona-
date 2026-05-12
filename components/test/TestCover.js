'use client'

import { useEffect, useState } from 'react'

const DEFAULT_LEGAL =
  'Herramienta educativa. No reemplaza diagnóstico profesional. Tus datos se usan solo para coordinar seguimiento con el Dr. Bello al enviar WhatsApp.'

/** Degradado solo en el borde derecho del panel foto: menos “corte” sobre el sujeto. */
const OVERLAY_DESKTOP = `linear-gradient(to right,
  rgba(15,123,94,0) 0%,
  rgba(15,123,94,0.02) 52%,
  rgba(15,123,94,0.10) 72%,
  rgba(15,123,94,0.28) 86%,
  rgba(15,123,94,0.52) 100%)`

const COVER_STYLES = (
  <style>{`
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

  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; }
  }
`}</style>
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

function PanelRayosDeLuz() {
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
          background: 'rgba(255,255,255,0.06)',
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
          background: 'rgba(255,255,255,0.04)',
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
          background: 'rgba(255,255,255,0.05)',
          animation: 'rayoLuz3 7s ease-in-out 2.8s infinite',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

export default function TestCover({ data, onStart, onIniciar }) {
  const [isMobile, setIsMobile] = useState(false)
  const [saliendo, setSaliendo] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 641)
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

  const color = data.colorPrimario || '#5B3FBF'
  const colorSecundario = data.colorSecundario ?? color
  const desktopBtnAnim =
    'subirFade 0.7s ease 0.7s both, pulsarBoton 2.5s ease 2s infinite'

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10
    const y = (e.clientY / window.innerHeight - 0.5) * 6
    const foto = document.getElementById('cover-foto')
    if (foto) {
      foto.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`
    }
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
            background: color,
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
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(to bottom, transparent 60%, ${color} 100%)`,
                  pointerEvents: 'none',
                }}
              />
            </div>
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
                    color: 'rgba(255,255,255,0.18)',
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
          </div>

          <div
            style={{
              flex: 1,
              background: `linear-gradient(
  135deg,
  ${color} 0%,
  ${colorSecundario} 35%,
  #0D8F6C 60%,
  ${color} 80%,
  ${colorSecundario} 100%
)`,
              backgroundSize: '300% 300%',
              animation: 'gradienteAnimar 8s ease infinite',
              padding: '56px max(20px, 5vw) 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              textAlign: 'center',
              minHeight: 0,
              position: 'relative',
              zIndex: 2,
              overflowX: 'hidden',
              overflowY: 'visible',
              boxSizing: 'border-box',
            }}
          >
            <PanelRayosDeLuz />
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
              }}
            >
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
                background: 'rgba(255,255,255,0.6)',
                borderRadius: '2px',
                margin: '10px auto 16px',
                animation: 'lineaCrecer 0.6s ease 1s both',
              }}
            />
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
              {headline}
            </p>
            <button
              type="button"
              onClick={handleStartClick}
              style={{
                ...btnMobile,
                animation:
                  'subirFade 0.7s ease 0.8s both, pulsarBoton 2.5s ease 2.2s infinite',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.12)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}
            >
              <span style={btnLabel}>Iniciar test</span>
              <span style={btnCircle}>
                <CtaArrow strokeColor={data.colorPrimario ?? color} />
              </span>
            </button>
            <p
              style={{
                fontSize: '10px',
                color: 'rgba(255,255,255,0.45)',
                lineHeight: 1.5,
                marginTop: '20px',
                maxWidth: '100%',
                width: '100%',
                textAlign: 'center',
                marginBottom: 0,
                animation: 'subirFade 0.7s ease 1s both',
                boxSizing: 'border-box',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                hyphens: 'auto',
              }}
            >
              {legal}
            </p>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {COVER_STYLES}
      <div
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
            backgroundImage: desktopCoverImg
              ? `url(${desktopCoverImg})`
              : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            animation: 'revelarFoto 1.2s ease forwards',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: OVERLAY_DESKTOP,
              pointerEvents: 'none',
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
            background: `linear-gradient(
  135deg,
  ${color} 0%,
  ${colorSecundario} 35%,
  #0D8F6C 60%,
  ${color} 80%,
  ${colorSecundario} 100%
)`,
            backgroundSize: '300% 300%',
            animation: 'gradienteAnimar 8s ease infinite',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 56px',
            position: 'relative',
            zIndex: 5,
            overflow: 'hidden',
          }}
        >
          <PanelRayosDeLuz />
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
                  background: 'rgba(255,255,255,0.15)',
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
              background: 'rgba(255,255,255,0.6)',
              borderRadius: '2px',
              marginBottom: '20px',
              animation: 'lineaCrecer 0.6s ease 0.9s both',
            }}
          />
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
            {headline}
          </p>

          <button
            type="button"
            onClick={handleStartClick}
            style={{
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
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background =
                'linear-gradient(90deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.32) 45%, rgba(255,255,255,0.14) 100%)'
              e.currentTarget.style.backgroundSize = '200% 100%'
              e.currentTarget.style.transform = 'scale(1.03)'
              e.currentTarget.style.transition = 'all 0.2s ease'
              e.currentTarget.style.animation = `${desktopBtnAnim}, shimmer 2s linear infinite`
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.backgroundSize = ''
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.animation = desktopBtnAnim
            }}
          >
            <span
              style={{
                color: '#fff',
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
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CtaArrow strokeColor={data.colorPrimario ?? color} />
            </span>
          </button>

          <p
            style={{
              fontSize: '10px',
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '320px',
              lineHeight: '1.5',
              marginTop: '24px',
              animation: 'subirFade 0.7s ease 0.9s both',
            }}
          >
            {legal}
          </p>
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
                color: 'rgba(255,255,255,0.1)',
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
