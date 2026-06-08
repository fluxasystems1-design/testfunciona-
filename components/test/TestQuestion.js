'use client'

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

function normalizarOpciones(pregunta) {
  const raw = pregunta.opciones
  if (!raw?.length) return []
  if (typeof raw[0] === 'object' && raw[0] !== null && 'texto' in raw[0]) {
    return raw.map((o) => {
      const row = {
        texto: o.texto,
        puntaje: Number(o.puntaje),
      }
      if (typeof o.icono === 'string' && o.icono) {
        row.icono = o.icono
      }
      return row
    })
  }
  const puntajes = pregunta.puntajes || []
  return raw.map((texto, i) => ({
    texto,
    puntaje: puntajes[i] ?? 0,
  }))
}

const QUESTION_STYLES = (
  <style>{`
  @keyframes bloquePreguntaEntrar {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes opcionEntrar {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes barraAnimar {
    0%   { width: 0%; }
    100% { width: var(--barra-width); }
  }

  @keyframes btnMarcar {
    0%   { transform: scale(1); }
    40%  { transform: scale(0.97); }
    70%  { transform: scale(1.02); }
    100% { transform: scale(1); }
  }

  @keyframes selBorde {
    0%   { transform: scaleY(0); opacity: 0; }
    45%  { transform: scaleY(1); opacity: 1; }
    100% { transform: scaleY(1); opacity: 1; }
  }

  @keyframes continuarEntrar {
    0%   {
      opacity: 0;
      transform: translateY(16px) scale(0.95);
    }
    60%  {
      opacity: 1;
      transform: translateY(-4px) scale(1.02);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes barraPulsar {
    0%   { opacity: 1; filter: brightness(1); }
    50%  { opacity: 0.82; filter: brightness(1.08); }
    100% { opacity: 1; filter: brightness(1); }
  }

  @keyframes etiquetaEntrar {
    from { opacity: 0; transform: translateX(-10px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .tq-continuar:focus-visible {
    outline: 3px solid rgba(255, 255, 255, 0.95);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      animation-delay: 0s !important;
    }
    * {
      transition-duration: 0.01ms !important;
    }
  }
`}</style>
)

const AnimPalabras = ({ color }) => (
  <>
    <style>{`
      @keyframes flotarAvatar {
        0%,100% { transform: translateY(0px); }
        50%      { transform: translateY(-6px); }
      }
      @keyframes letraFlotar1 {
        0%   { opacity: 0; transform: translate(0px, 0px) scale(0.5); }
        30%  { opacity: 1; transform: translate(-15px, -20px) scale(1); }
        70%  { opacity: 0.8; transform: translate(-20px, -35px) scale(1.1); }
        100% { opacity: 0; transform: translate(-25px, -55px) scale(0.8); }
      }
      @keyframes letraFlotar2 {
        0%   { opacity: 0; transform: translate(0px, 0px) scale(0.5); }
        30%  { opacity: 1; transform: translate(10px, -15px) scale(1); }
        70%  { opacity: 0.8; transform: translate(15px, -30px) scale(1.1); }
        100% { opacity: 0; transform: translate(20px, -50px) scale(0.8); }
      }
      @keyframes letraFlotar3 {
        0%   { opacity: 0; transform: translate(0px, 0px) scale(0.5); }
        30%  { opacity: 1; transform: translate(-5px, -25px) scale(1); }
        70%  { opacity: 0.8; transform: translate(-8px, -40px) scale(1.1); }
        100% { opacity: 0; transform: translate(-10px, -60px) scale(0.8); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '260px',
        margin: '0 auto',
      }}
    >
      <img
        src="/images/fatiga-p4.png"
        alt="Persona con dificultad para encontrar palabras"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          animation: 'flotarAvatar 4s ease-in-out infinite',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '55%',
          fontSize: '20px',
          fontWeight: '900',
          color,
          animation: 'letraFlotar1 2s ease-in-out 0s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ?
      </div>

      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '45%',
          fontSize: '16px',
          fontWeight: '900',
          color,
          opacity: 0.7,
          animation: 'letraFlotar2 2s ease-in-out 0.7s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ...
      </div>

      <div
        style={{
          position: 'absolute',
          top: '12%',
          left: '50%',
          fontSize: '14px',
          fontWeight: '900',
          color,
          opacity: 0.6,
          animation: 'letraFlotar3 2s ease-in-out 1.3s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ?
      </div>
    </div>
  </>
)

const AnimMente = ({ color }) => (
  <>
    <style>{`
      @keyframes flotarMente {
        0%,100% { transform: translateY(0px); }
        50%      { transform: translateY(-6px); }
      }
      @keyframes brillarIzq {
        0%,100% { filter: brightness(1) drop-shadow(0 0 4px ${color}44); }
        50%      { filter: brightness(1.15) drop-shadow(0 0 12px ${color}88); }
      }
      @keyframes nubeFlotar {
        0%,100% { transform: translateY(0px) translateX(0px); opacity: 0.85; }
        33%     { transform: translateY(-4px) translateX(3px); opacity: 1; }
        66%     { transform: translateY(2px) translateX(-3px); opacity: 0.9; }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '400px',
        margin: '8px auto',
        animation: 'flotarMente 4s ease-in-out infinite',
      }}
    >
      <img
        src="/images/mentep3.png"
        alt="Comparación mente clara vs mente nublada"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '12px',
        }}
      />

      {/* Brillo sobre el cerebro activo izquierdo */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '42%',
          height: '80%',
          borderRadius: '8px',
          animation: 'brillarIzq 2.5s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />

      {/* Nube flotante sobre cerebro derecho */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          right: '5%',
          fontSize: '28px',
          animation: 'nubeFlotar 3s ease-in-out infinite',
          pointerEvents: 'none',
          opacity: 0.7,
        }}
      >
        ☁️
      </div>
      <div
        style={{
          position: 'absolute',
          top: '2%',
          right: '18%',
          fontSize: '18px',
          animation: 'nubeFlotar 3s ease-in-out 0.8s infinite',
          pointerEvents: 'none',
          opacity: 0.5,
        }}
      >
        ☁️
      </div>
    </div>
  </>
)

const AnimHormigueo = ({ color }) => {
  const [particulas, setParticulas] = useState([])
  const idRef = useRef(0)

  useEffect(() => {
    const yemas = [
      { x: 18, y: 11 },
      { x: 25, y: 7 },
      { x: 32, y: 5 },
      { x: 39, y: 7 },
      { x: 58, y: 7 },
      { x: 65, y: 5 },
      { x: 72, y: 7 },
      { x: 79, y: 11 },
      { x: 22, y: 15 },
      { x: 30, y: 17 },
      { x: 36, y: 15 },
      { x: 62, y: 15 },
      { x: 70, y: 17 },
      { x: 76, y: 15 },
    ]

    const jitter = () => (Math.random() - 0.5) * 2.2

    let activo = true

    const intervalo = setInterval(() => {
      const cantidad = 5 + Math.floor(Math.random() * 3)
      const nuevas = []

      for (let i = 0; i < cantidad; i++) {
        const base = yemas[Math.floor(Math.random() * yemas.length)]
        idRef.current += 1
        nuevas.push({
          id: idRef.current,
          x: Math.min(92, Math.max(8, base.x + jitter())),
          y: Math.min(28, Math.max(3, base.y + jitter())),
          size: Math.random() * 1.8 + 1.4,
          duration: Math.floor(Math.random() * 160) + 240,
        })
      }

      if (!activo) return
      setParticulas((prev) => [...prev, ...nuevas])

      window.setTimeout(() => {
        if (!activo) return
        setParticulas((prev) =>
          prev.filter((p) => !nuevas.find((n) => n.id === p.id))
        )
      }, 520)
    }, 280)

    return () => {
      activo = false
      clearInterval(intervalo)
    }
  }, [])

  return (
    <>
      <style>{`
        @keyframes flotarManos {
          0%,100% { transform: translateY(0px); }
          50%     { transform: translateY(-6px); }
        }
        @keyframes particulaAparecer {
          0%   { opacity: 0; transform: scale(0.2); }
          12%  { opacity: 1; transform: scale(1); }
          35%  { opacity: 0.95; transform: scale(1.08); }
          55%  { opacity: 0.65; transform: scale(0.85); }
          100% { opacity: 0; transform: scale(0); }
        }
      `}</style>

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '420px',
          margin: '8px auto',
          display: 'inline-block',
        }}
      >
        <img
          src="/images/manostestmagnesio.png"
          alt="Manos"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            animation: 'flotarManos 4s ease-in-out infinite',
          }}
        />

        {particulas.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                borderRadius: '50%',
                background: color,
                animation: `particulaAparecer ${p.duration}ms cubic-bezier(0.4, 0, 0.2, 1) forwards`,
                boxShadow: `0 0 ${Math.max(3, p.size * 2.2)}px ${color}99`,
              }}
            />
          </div>
        ))}
      </div>
    </>
  )
}

const AnimSueno = ({ color: _color, isMobile }) => (
  <>
    <style>{`
      @keyframes respirar {
        0%,100% { transform: translateY(0px); }
        50%     { transform: translateY(-8px); }
      }
      @keyframes suenoZ1 {
        0%   { opacity: 0; transform: translate(0, 6px) scale(0.65); }
        18%  { opacity: 1; }
        78%  { opacity: 0.85; }
        100% { opacity: 0; transform: translate(10px, -26px) scale(1.05); }
      }
      @keyframes suenoZ2 {
        0%   { opacity: 0; transform: translate(0, 8px) scale(0.58); }
        18%  { opacity: 1; }
        78%  { opacity: 0.75; }
        100% { opacity: 0; transform: translate(14px, -34px) scale(1.12); }
      }
      @keyframes suenoZ3 {
        0%   { opacity: 0; transform: translate(0, 10px) scale(0.52); }
        18%  { opacity: 1; }
        78%  { opacity: 0.65; }
        100% { opacity: 0; transform: translate(18px, -42px) scale(1.18); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: isMobile ? '240px' : '260px',
        margin: '0 auto',
        padding: isMobile ? '0' : '0',
        animation: 'respirar 4s ease-in-out infinite',
      }}
    >
      <img
        src="/images/dormir.png"
        alt="Persona durmiendo"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
        }}
      />

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: isMobile ? '36%' : '34%',
          left: isMobile ? '40%' : '38%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: isMobile ? '13px' : '15px',
            fontWeight: '900',
            color: '#1A2F6B',
            fontFamily: 'Georgia, serif',
            lineHeight: 1,
            textShadow: '0 2px 6px rgba(26,47,107,0.35)',
            animation: 'suenoZ1 2.3s ease-in-out 0s infinite',
          }}
        >
          z
        </div>
      </div>

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: isMobile ? '29%' : '27%',
          left: isMobile ? '36%' : '34%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: isMobile ? '17px' : '20px',
            fontWeight: '900',
            color: '#1A2F6B',
            fontFamily: 'Georgia, serif',
            lineHeight: 1,
            textShadow: '0 2px 8px rgba(26,47,107,0.35)',
            animation: 'suenoZ2 2.3s ease-in-out 0.72s infinite',
          }}
        >
          Z
        </div>
      </div>

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: isMobile ? '21%' : '19%',
          left: isMobile ? '32%' : '30%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: isMobile ? '22px' : '26px',
            fontWeight: '900',
            color: '#1A2F6B',
            fontFamily: 'Georgia, serif',
            lineHeight: 1,
            textShadow: '0 2px 10px rgba(26,47,107,0.35)',
            animation: 'suenoZ3 2.3s ease-in-out 1.44s infinite',
          }}
        >
          Z
        </div>
      </div>
    </div>
  </>
)

const AnimPalpitaciones = () => (
  <>
    <style>{`
      @keyframes flotarPersonaje {
        0%,100% { transform: translateY(0px); }
        50%     { transform: translateY(-6px); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '260px',
        margin: '0 auto',
      }}
    >
      <img
        src="/images/p5-palpitaciones.png"
        alt="Persona con palpitaciones"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          animation: 'flotarPersonaje 3s ease-in-out infinite',
        }}
      />
    </div>
  </>
)

const AnimFatiga = ({ color }) => (
  <>
    <style>{`
      @keyframes cabecear {
        0%,100% { transform: rotate(0deg) translateY(0px); }
        30%     { transform: rotate(-8deg) translateY(3px); }
        60%     { transform: rotate(-12deg) translateY(5px); }
        80%     { transform: rotate(-8deg) translateY(3px); }
      }
      @keyframes flotarFatiga {
        0%,100% { transform: translateY(0px); }
        50%     { transform: translateY(-5px); }
      }
      @keyframes zzzFatiga1 {
        0%   { opacity: 0; transform: translateY(0px) scale(0.7); }
        20%  { opacity: 0.8; }
        80%  { opacity: 0.6; }
        100% { opacity: 0; transform: translateY(-20px) scale(1); }
      }
      @keyframes zzzFatiga2 {
        0%   { opacity: 0; transform: translateY(0px) scale(0.6); }
        20%  { opacity: 0.8; }
        80%  { opacity: 0.6; }
        100% { opacity: 0; transform: translateY(-28px) scale(1.1); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '260px',
        margin: '0 auto',
      }}
    >
      <img
        src="/images/p7.png"
        alt="Persona agotada en escritorio"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          animation: 'flotarFatiga 5s ease-in-out infinite',
        }}
      />

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '8%',
          left: '60%',
          fontSize: '13px',
          fontWeight: '900',
          color,
          fontFamily: 'Georgia, serif',
          animation: 'zzzFatiga1 2.5s ease-in-out 0s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
          opacity: 0,
        }}
      >
        z
      </div>

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '2%',
          left: '55%',
          fontSize: '18px',
          fontWeight: '900',
          color,
          fontFamily: 'Georgia, serif',
          animation: 'zzzFatiga2 2.5s ease-in-out 1s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
          opacity: 0,
        }}
      >
        Z
      </div>
    </div>
  </>
)

const AnimLaboratorio = ({ color }) => (
  <>
    <style>{`
      @keyframes flotarLab {
        0%,100% { transform: translateY(0px); }
        50%     { transform: translateY(-6px); }
      }
      @keyframes parpadearOjo {
        0%,90%,100% { transform: scaleY(1); }
        95%         { transform: scaleY(0.1); }
      }
      @keyframes temblarPapel {
        0%,100% { transform: rotate(0deg); }
        25%     { transform: rotate(-1.5deg); }
        75%     { transform: rotate(1.5deg); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '260px',
        margin: '0 auto',
      }}
    >
      <img
        src="/images/p10.png"
        alt="Persona revisando resultados médicos"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          animation: 'flotarLab 4s ease-in-out infinite',
        }}
      />

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '5%',
          left: '62%',
          fontSize: '28px',
          fontWeight: '900',
          color,
          animation: 'flotarLab 2.5s ease-in-out 0.5s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
          textShadow: `0 2px 8px ${color}44`,
        }}
      >
        ?
      </div>

      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '0%',
          left: '55%',
          fontSize: '18px',
          fontWeight: '900',
          color,
          opacity: 0.6,
          animation: 'flotarLab 2.5s ease-in-out 1.2s infinite',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ?
      </div>
    </div>
  </>
)

const AnimAura = ({ imagen }) => (
  <>
    <style>{`
      @keyframes rayoFlotar1 {
        0%   { opacity: 0; transform: translate(0, 0) scale(0.6) rotate(-15deg); }
        30%  { opacity: 1; transform: translate(-8px, -12px) scale(1.1) rotate(-15deg); }
        70%  { opacity: 0.8; transform: translate(-12px, -20px) scale(1.2) rotate(-15deg); }
        100% { opacity: 0; transform: translate(-16px, -32px) scale(0.8) rotate(-15deg); }
      }
      @keyframes rayoFlotar2 {
        0%   { opacity: 0; transform: translate(0, 0) scale(0.5) rotate(20deg); }
        30%  { opacity: 1; transform: translate(10px, -15px) scale(1.1) rotate(20deg); }
        70%  { opacity: 0.8; transform: translate(16px, -25px) scale(1.2) rotate(20deg); }
        100% { opacity: 0; transform: translate(20px, -38px) scale(0.7) rotate(20deg); }
      }
      @keyframes rayoFlotar3 {
        0%   { opacity: 0; transform: translate(0, 0) scale(0.7) rotate(5deg); }
        30%  { opacity: 1; transform: translate(5px, -18px) scale(1.15) rotate(5deg); }
        70%  { opacity: 0.7; transform: translate(8px, -30px) scale(1.1) rotate(5deg); }
        100% { opacity: 0; transform: translate(10px, -45px) scale(0.6) rotate(5deg); }
      }
      @keyframes brillarDestello {
        0%, 100% { opacity: 0.6; transform: scale(1); }
        50%       { opacity: 1; transform: scale(1.3); }
      }
      @keyframes flotarAura {
        0%, 100% { transform: translateY(0px); }
        50%      { transform: translateY(-6px); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '280px',
        margin: '0 auto',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          fontSize: '22px',
          animation: 'rayoFlotar1 2s ease-in-out 0s infinite',
          pointerEvents: 'none',
          zIndex: 2,
          filter: 'drop-shadow(0 0 6px #FFD700)',
        }}
        aria-hidden
      >
        ⚡
      </span>

      <span
        style={{
          position: 'absolute',
          top: '10%',
          right: '12%',
          fontSize: '18px',
          animation: 'rayoFlotar2 2.4s ease-in-out 0.6s infinite',
          pointerEvents: 'none',
          zIndex: 2,
          filter: 'drop-shadow(0 0 6px #FFD700)',
        }}
        aria-hidden
      >
        ⚡
      </span>

      <span
        style={{
          position: 'absolute',
          top: '20%',
          right: '25%',
          fontSize: '14px',
          animation: 'rayoFlotar3 1.8s ease-in-out 1.2s infinite',
          pointerEvents: 'none',
          zIndex: 2,
          filter: 'drop-shadow(0 0 4px #FFD700)',
        }}
        aria-hidden
      >
        ✦
      </span>

      <span
        style={{
          position: 'absolute',
          top: '25%',
          left: '20%',
          fontSize: '12px',
          animation: 'brillarDestello 1.5s ease-in-out 0.3s infinite',
          pointerEvents: 'none',
          zIndex: 2,
          filter: 'drop-shadow(0 0 4px #FFD700)',
          color: '#FFD700',
        }}
        aria-hidden
      >
        ★
      </span>

      {typeof imagen === 'string' && imagen.trim() ? (
        <img
          src={imagen.trim()}
          alt="Persona con aura visual de migraña"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            animation: 'flotarAura 4s ease-in-out infinite',
            position: 'relative',
            zIndex: 1,
            filter: 'drop-shadow(0 8px 24px rgba(192,57,79,0.3))',
          }}
        />
      ) : null}
    </div>
  </>
)

const AnimCalendario = ({ color }) => {
  const dias = [3, 7, 11, 15, 18, 22, 25, 28]
  return (
    <>
      <style>{`
        @keyframes flotarCal {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes marcarX {
          0% { opacity: 0; transform: scale(0) rotate(-20deg); }
          60% { opacity: 1; transform: scale(1.2) rotate(5deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes pulsarX {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>

      <div
        role="img"
        aria-label="Calendario del mes con varios días marcados como episodios"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '260px',
          margin: '0 auto',
          animation: 'flotarCal 4s ease-in-out infinite',
        }}
      >
        <svg
          viewBox="0 0 260 280"
          width="100%"
          style={{
            display: 'block',
            filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.12))',
          }}
        >
          <rect
            x="10"
            y="30"
            width="240"
            height="240"
            rx="16"
            fill="#fff"
            stroke="#e0e0e0"
            strokeWidth={1.5}
          />

          <rect x="10" y="30" width="240" height="48" rx="16" fill={color} />
          <rect x="10" y="58" width="240" height="20" fill={color} />

          <text
            x="130"
            y="62"
            textAnchor="middle"
            fill="#fff"
            fontSize="16"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Este mes
          </text>

          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => (
            <text
              key={`cal-wd-${i}`}
              x={30 + i * 32}
              y="104"
              textAnchor="middle"
              fill="#999"
              fontSize="11"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              {d}
            </text>
          ))}

          {Array.from({ length: 28 }, (_, i) => {
            const col = i % 7
            const row = Math.floor(i / 7)
            const cx = 30 + col * 32
            const cy = 128 + row * 36
            const dia = i + 1
            const marcado = dias.includes(dia)
            const idx = marcado ? dias.indexOf(dia) : 0
            return (
              <g key={`cal-dia-${dia}`}>
                <text
                  x={cx}
                  y={cy}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={marcado ? color : '#ccc'}
                  fontSize="12"
                  fontWeight={marcado ? '800' : '400'}
                  fontFamily="system-ui, sans-serif"
                >
                  {dia}
                </text>
                {marcado ? (
                  <text
                    x={cx}
                    y={cy - 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={color}
                    fontSize="18"
                    fontWeight="900"
                    fontFamily="system-ui, sans-serif"
                    aria-hidden
                    style={{
                      animation: `marcarX 0.4s cubic-bezier(0.34,1.56,0.64,1) ${0.3 + idx * 0.15}s both, pulsarX 2s ease-in-out ${1 + idx * 0.15}s infinite`,
                    }}
                  >
                    ✕
                  </text>
                ) : null}
              </g>
            )
          })}
        </svg>
      </div>
    </>
  )
}

function AnimOlvido({ imagen }) {
  const src =
    typeof imagen === 'string' && imagen.trim()
      ? imagen.trim()
      : '/images/alzheimer-avatar.png'

  return (
    <div
      style={{
        position: 'relative',
        display: 'block',
        width: '100%',
        maxWidth: '260px',
        margin: '0 auto',
        textAlign: 'center',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        @keyframes flotarP1 {
          0%, 100% { transform: translateY(0px) rotate(-8deg); opacity: 0.9; }
          50% { transform: translateY(-14px) rotate(-8deg); opacity: 1; }
        }
        @keyframes flotarP2 {
          0%, 100% { transform: translateY(0px) rotate(5deg); opacity: 0.7; }
          50% { transform: translateY(-20px) rotate(5deg); opacity: 1; }
        }
        @keyframes flotarP3 {
          0%, 100% { transform: translateY(0px) rotate(-3deg); opacity: 0.8; }
          50% { transform: translateY(-10px) rotate(-3deg); opacity: 1; }
        }
      `}</style>

      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: 'clamp(6px, 2.5vw, 10px)',
          left: '52%',
          fontSize: 'clamp(24px, 8vw, 32px)',
          fontWeight: '900',
          color: '#1A4A2E',
          animation: 'flotarP1 2.2s ease-in-out infinite',
          zIndex: 2,
          lineHeight: 1,
          pointerEvents: 'none',
        }}
      >
        ?
      </span>

      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: '0px',
          left: '65%',
          fontSize: 'clamp(17px, 5.5vw, 22px)',
          fontWeight: '900',
          color: '#1A4A2E',
          animation: 'flotarP2 2.8s ease-in-out infinite',
          zIndex: 2,
          lineHeight: 1,
          pointerEvents: 'none',
        }}
      >
        ?
      </span>

      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: 'clamp(14px, 4vw, 20px)',
          left: '42%',
          fontSize: 'clamp(13px, 4vw, 16px)',
          fontWeight: '900',
          color: '#1A4A2E',
          animation: 'flotarP3 1.9s ease-in-out infinite',
          zIndex: 2,
          lineHeight: 1,
          pointerEvents: 'none',
        }}
      >
        ?
      </span>

      <img
        src={src}
        alt="Personaje alzheimer"
        style={{
          width: '100%',
          maxWidth: '220px',
          height: 'auto',
          objectFit: 'contain',
          position: 'relative',
          zIndex: 1,
          filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.12))',
        }}
      />
    </div>
  )
}

const AnimPersonajeImagenFlotante = ({ src, alt, isMobile }) => (
  <>
    <style>{`
      @keyframes flotarPersonajeImagen {
        0%,100% { transform: translateY(0px); }
        50%     { transform: translateY(-6px); }
      }
    `}</style>
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: isMobile ? '260px' : '300px',
        margin: '0 auto',
        animation: 'flotarPersonajeImagen 4s ease-in-out infinite',
      }}
    >
      <img
        src={src}
        alt={alt || 'Ilustración'}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '12px',
        }}
      />
    </div>
  </>
)

export default function TestQuestion({
  pregunta,
  onSelect,
  colorPrimario,
  numeroActual,
  totalPreguntas,
}) {
  const { texto, subtexto } = pregunta

  const opciones = useMemo(() => normalizarOpciones(pregunta), [pregunta])

  const [isMobile, setIsMobile] = useState(false)
  /** Preguntas tipo personaje: fila imagen+texto en ≥1024px; columna única en tablet para evitar desbordes. */
  const [isPersonajeStacked, setIsPersonajeStacked] = useState(false)

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      setIsMobile(w < 768)
      setIsPersonajeStacked(w < 1024)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const [seleccionado, setSeleccionado] = useState(null)
  const [puntajeSeleccionado, setPuntajeSeleccionado] = useState(null)
  const [mostrarContinuar, setMostrarContinuar] = useState(false)

  const continuarRef = useRef(null)
  const puntajeRef = useRef(null)
  puntajeRef.current = puntajeSeleccionado

  useEffect(() => {
    setSeleccionado(null)
    setPuntajeSeleccionado(null)
    setMostrarContinuar(false)
  }, [texto, subtexto])

  const denseLabels = useMemo(
    () => opciones.some((o) => o.texto.length > 34),
    [opciones]
  )

  const primario = colorPrimario || '#333'

  const esImagenTipo = pregunta.tipo === 'imagen'
  const esTipoIconos = pregunta.tipo === 'iconos'
  const esTipoPersonaje = pregunta.tipo === 'personaje'
  const sintomasPersonaje = Array.isArray(pregunta.sintomasList)
    ? pregunta.sintomasList
    : []
  const esSuenoDesktop =
    esImagenTipo && pregunta.animacion === 'sueno' && !isMobile
  /** Pregunta hormigueo (magnesio): sin barra gris de intensidad; el texto en 2 columnas va en varias líneas en móvil. */
  const sinBarraIntensidadHormigueo = pregunta.animacion === 'hormigueo'

  const NIVELES = [
    {
      ancho: '15%',
      color: '#2E7D32',
      etiqueta: 'Muy bajo',
      icon: '○',
    },
    {
      ancho: '40%',
      color: '#F9A825',
      etiqueta: 'Leve',
      icon: '◔',
    },
    {
      ancho: '70%',
      color: '#E64A19',
      etiqueta: 'Moderado',
      icon: '◑',
    },
    {
      ancho: '100%',
      color: '#B71C1C',
      etiqueta: 'Severo',
      icon: '●',
    },
  ]

  const nivelActual =
    puntajeSeleccionado !== null
      ? NIVELES[Math.min(Math.max(puntajeSeleccionado, 0), 3)]
      : null

  const handleSeleccionar = (opcion, index) => {
    setSeleccionado(index)
    setPuntajeSeleccionado(opcion.puntaje)
    setMostrarContinuar(false)
    window.setTimeout(() => setMostrarContinuar(true), 400)
  }

  const handleContinuar = useCallback(() => {
    const p = puntajeRef.current
    if (p === null) return
    setMostrarContinuar(false)
    setSeleccionado(null)
    setPuntajeSeleccionado(null)
    onSelect(p)
  }, [onSelect])

  useEffect(() => {
    if (!mostrarContinuar) return
    const t = window.setTimeout(() => {
      continuarRef.current?.focus({ preventScroll: true })
    }, 80)
    return () => window.clearTimeout(t)
  }, [mostrarContinuar])

  useEffect(() => {
    if (!mostrarContinuar) return
    const onKey = (e) => {
      if (e.key !== 'Enter' || e.repeat) return
      e.preventDefault()
      handleContinuar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mostrarContinuar, handleContinuar])

  const barEase = 'cubic-bezier(0.22, 1.12, 0.36, 1)'

  const renderBarraNivelYContinuar = () => (
    <>
      {sinBarraIntensidadHormigueo ? (
        nivelActual ? (
          <div
            style={{
              width: '100%',
              marginTop: '8px',
              animation: 'fadeIn 0.32s ease',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '4px',
                fontSize: '13px',
                fontWeight: '700',
                color: '#333',
                animation:
                  'etiquetaEntrar 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.52s both',
              }}
            >
              <span style={{ fontSize: '16px', lineHeight: 1 }} aria-hidden>
                {nivelActual.icon}
              </span>
              <span>{nivelActual.etiqueta}</span>
            </div>
          </div>
        ) : null
      ) : (
        <div
          style={{
            width: '100%',
            marginTop: '8px',
            animation: nivelActual != null ? 'fadeIn 0.32s ease' : 'none',
          }}
        >
          <div
            style={{
              height: '16px',
              background: 'rgba(0,0,0,0.08)',
              borderRadius: '8px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.06)',
            }}
          >
            {nivelActual ? (
              <div
                key={`bar-${puntajeSeleccionado}-${seleccionado}`}
                style={{
                  height: '100%',
                  width: '0%',
                  maxWidth: '100%',
                  background: `linear-gradient(180deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 42%), ${nivelActual.color}`,
                  borderRadius: '8px',
                  boxShadow: `0 0 16px ${nivelActual.color}55, 0 2px 6px rgba(0,0,0,0.12)`,
                  '--barra-width': nivelActual.ancho,
                  animation: `barraAnimar 0.58s ${barEase} forwards, barraPulsar 2.4s ease-in-out 0.58s infinite`,
                }}
              />
            ) : null}
          </div>

          {nivelActual ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '10px',
                fontSize: '13px',
                fontWeight: '700',
                color: '#333',
                animation:
                  'etiquetaEntrar 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.52s both',
              }}
            >
              <span style={{ fontSize: '16px', lineHeight: 1 }} aria-hidden>
                {nivelActual.icon}
              </span>
              <span>{nivelActual.etiqueta}</span>
            </div>
          ) : (
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '11px',
                color: '#888',
                fontWeight: '600',
              }}
            >
              Elige una opción para ver el nivel de intensidad.
            </p>
          )}
        </div>
      )}

      {mostrarContinuar && puntajeSeleccionado !== null ? (
        <button
          ref={continuarRef}
          type="button"
          className="tq-continuar"
          onClick={handleContinuar}
          style={{
            marginTop: '14px',
            width: '100%',
            minHeight: '52px',
            padding: '15px 24px',
            borderRadius: '7px',
            border: 'none',
            background: primario,
            color: '#fff',
            fontSize: '13px',
            fontWeight: '800',
            letterSpacing: '1.6px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            transition:
              'transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease',
            animation:
              'continuarEntrar 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.filter = 'brightness(1.06)'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.filter = 'brightness(1)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Continuar
        </button>
      ) : null}
    </>
  )

  const renderBotonesTipoImagen = (rootMargin = '16px auto 0', opts = {}) => {
    const { maxWidthTwo = '420px', fontSizeTwo = '11px' } = opts
    if (!opciones?.length) return null

    const dense =
      opts.denseLabels !== undefined ? opts.denseLabels : denseLabels

    const mapBotones = (layout) =>
      opciones.map((opcion, i) => {
        const estaSeleccionado = seleccionado === i
        const hormigueoFilaMovil =
          sinBarraIntensidadHormigueo && isMobile && layout === 'row'
        const fontSize =
          layout === 'col'
            ? isMobile
              ? dense
                ? '11px'
                : '12px'
              : '12px'
            : fontSizeTwo
        const letterSpacing =
          layout === 'col'
            ? isMobile
              ? dense
                ? '1.2px'
                : '1.8px'
              : '1.8px'
            : '1.5px'
        const fontSizeFinal = hormigueoFilaMovil ? '10px' : fontSize
        const letterSpacingFinal = hormigueoFilaMovil ? '0.55px' : letterSpacing
        const staggerMs = 45 + i * 42
        return (
          <button
            key={`${i}-${opcion.texto.slice(0, 24)}`}
            type="button"
            onClick={() => handleSeleccionar(opcion, i)}
            style={{
              position: 'relative',
              width: layout === 'col' ? '100%' : undefined,
              flex: layout === 'col' ? undefined : 1,
              minWidth: layout === 'row' ? 0 : undefined,
              minHeight: '56px',
              display: 'flex',
              alignItems: 'center',
              border: estaSeleccionado
                ? '2px solid rgba(255,255,255,0.95)'
                : '2px solid transparent',
              borderRadius: '8px',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: estaSeleccionado
                ? 'rgba(255,255,255,0.97)'
                : primario,
              transition:
                'background-color 0.22s ease, border 0.22s ease, box-shadow 0.22s ease',
              animation: estaSeleccionado
                ? 'btnMarcar 0.45s ease forwards'
                : `opcionEntrar 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms backwards`,
              boxShadow: estaSeleccionado
                ? `0 4px 20px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.35) inset`
                : 'none',
            }}
            onMouseOver={(e) => {
              if (seleccionado !== i) {
                e.currentTarget.style.filter = 'brightness(0.9)'
              }
            }}
            onMouseOut={(e) => {
              if (seleccionado !== i) {
                e.currentTarget.style.filter = 'brightness(1)'
              }
            }}
          >
            {estaSeleccionado ? (
              <span
                aria-hidden
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '10%',
                  bottom: '10%',
                  width: '4px',
                  background: 'rgba(255,255,255,0.95)',
                  borderRadius: '0 3px 3px 0',
                  transformOrigin: 'center left',
                  animation: 'selBorde 0.32s ease forwards',
                  pointerEvents: 'none',
                }}
              />
            ) : null}
            <span
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding:
                  layout === 'col'
                    ? isMobile
                      ? '0 18px'
                      : '0 22px'
                    : isMobile
                      ? hormigueoFilaMovil
                        ? '0 4px'
                        : '0 12px'
                      : '0 14px',
                color: estaSeleccionado ? primario : '#fff',
                fontSize: fontSizeFinal,
                fontWeight: '800',
                letterSpacing: letterSpacingFinal,
                textTransform: 'uppercase',
                textAlign: 'center',
                lineHeight: hormigueoFilaMovil ? 1.28 : '1.3',
                transition: 'color 0.2s ease',
                ...(hormigueoFilaMovil
                  ? {
                      minWidth: 0,
                      width: '100%',
                      whiteSpace: 'normal',
                      overflowWrap: 'break-word',
                      wordBreak: 'break-word',
                    }
                  : {}),
              }}
            >
              {opcion.texto}
            </span>
          </button>
        )
      })

    return (
      <>
        {opciones.length > 2 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              width: '100%',
              maxWidth: '420px',
              margin: rootMargin,
            }}
          >
            {mapBotones('col')}
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              gap: '12px',
              width: '100%',
              maxWidth: maxWidthTwo,
              margin: rootMargin,
            }}
          >
            {mapBotones('row')}
          </div>
        )}
        {renderBarraNivelYContinuar()}
      </>
    )
  }

  const contadorTipoImagen = (justifyContent) =>
    numeroActual != null && totalPreguntas != null ? (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px',
          justifyContent,
        }}
      >
        <span
          style={{
            background: primario,
            color: '#fff',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '15px',
            fontWeight: '800',
            flexShrink: 0,
          }}
        >
          {numeroActual}
        </span>
        <span
          style={{
            fontSize: '13px',
            color: '#777',
            fontWeight: '500',
          }}
        >
          de {totalPreguntas}
        </span>
      </div>
    ) : null

  return (
    <>
      {QUESTION_STYLES}

      <div
        style={{
          ['--tq-primary']: primario,
          minHeight: '100vh',
          backgroundColor: '#eceff3',
          backgroundImage: `
            radial-gradient(
              ellipse 130% 90% at 50% -30%,
              color-mix(in srgb, var(--tq-primary) 16%, transparent) 0%,
              transparent 55%
            ),
            radial-gradient(
              ellipse 65% 45% at 102% 102%,
              color-mix(in srgb, var(--tq-primary) 9%, transparent) 0%,
              transparent 48%
            ),
            radial-gradient(
              circle,
              rgba(95, 105, 125, 0.065) 1px,
              transparent 1.35px
            )
          `,
          backgroundSize: '100% 100%, 100% 100%, 30px 30px',
          backgroundRepeat: 'no-repeat, no-repeat, repeat',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
        }}
      >
        <div
          style={{
            flex: esSuenoDesktop ? '0 0 auto' : 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            width: '100%',
          }}
        >
          {esImagenTipo ? (
            pregunta.animacion === 'sueno' ? (
              isMobile ? (
                <div
                  key={texto}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '16px 20px 20px',
                    maxWidth: '520px',
                    margin: '0 auto',
                    width: '100%',
                    textAlign: 'center',
                    boxSizing: 'border-box',
                    animation:
                      'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                  }}
                >
                  {contadorTipoImagen('center')}
                  <h2
                    style={{
                      fontSize: '20px',
                      fontWeight: '800',
                      color: '#1a1a1a',
                      lineHeight: '1.3',
                      marginBottom: '10px',
                    }}
                  >
                    {texto}
                  </h2>
                  {subtexto ? (
                    <p
                      style={{
                        fontSize: '12px',
                        color: '#888',
                        lineHeight: '1.6',
                        marginBottom: '0',
                      }}
                    >
                      {subtexto}
                    </p>
                  ) : null}
                  <AnimSueno color={primario} isMobile />
                  {renderBotonesTipoImagen()}
                </div>
              ) : (
                <div
                  key={texto}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    animation:
                      'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      gap: '28px',
                      width: '100%',
                      maxWidth: '900px',
                      margin: '0 auto',
                      padding: '20px 40px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={{
                        flex: '0 0 42%',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'center',
                      }}
                    >
                      <AnimSueno color={primario} isMobile={false} />
                    </div>
                    <div
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        textAlign: 'left',
                        minWidth: 0,
                      }}
                    >
                      {contadorTipoImagen('flex-start')}
                      <h2
                        style={{
                          fontSize: '26px',
                          fontWeight: '800',
                          color: '#1a1a1a',
                          lineHeight: '1.3',
                          marginBottom: '10px',
                          textAlign: 'left',
                          width: '100%',
                        }}
                      >
                        {texto}
                      </h2>
                      {subtexto ? (
                        <p
                          style={{
                            fontSize: '12px',
                            color: '#888',
                            lineHeight: '1.6',
                            marginBottom: '0',
                            textAlign: 'left',
                            width: '100%',
                          }}
                        >
                          {subtexto}
                        </p>
                      ) : null}
                      {renderBotonesTipoImagen('16px 0 0')}
                    </div>
                  </div>
                </div>
              )
            ) : pregunta.animacion === 'mente' ? (
              <div
                key={texto}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '20px 20px 24px',
                  maxWidth: '520px',
                  margin: '0 auto',
                  width: '100%',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                  animation:
                    'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                }}
              >
                {contadorTipoImagen('center')}
                <h2
                  style={{
                    fontSize: isMobile ? '20px' : '26px',
                    fontWeight: '800',
                    color: '#1a1a1a',
                    lineHeight: '1.3',
                    marginBottom: '10px',
                  }}
                >
                  {texto}
                </h2>
                {subtexto ? (
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#888',
                      lineHeight: '1.6',
                      marginBottom: '0',
                    }}
                  >
                    {subtexto}
                  </p>
                ) : null}
                <AnimMente color={primario} />
                {renderBotonesTipoImagen('16px auto 0', {
                  maxWidthTwo: '400px',
                  fontSizeTwo: '12px',
                })}
              </div>
            ) : typeof pregunta.imagen === 'string' &&
              pregunta.imagen.trim() ? (
              <div
                key={texto}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '20px 20px 24px',
                  maxWidth: '520px',
                  margin: '0 auto',
                  width: '100%',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                  animation:
                    'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                }}
              >
                {contadorTipoImagen('center')}
                <h2
                  style={{
                    fontSize: isMobile ? '20px' : '26px',
                    fontWeight: '800',
                    color: '#1a1a1a',
                    lineHeight: '1.3',
                    marginBottom: '10px',
                  }}
                >
                  {texto}
                </h2>
                {subtexto ? (
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#888',
                      lineHeight: '1.6',
                      marginBottom: '0',
                    }}
                  >
                    {subtexto}
                  </p>
                ) : null}
                <div style={{ marginTop: '8px', width: '100%' }}>
                  <AnimPersonajeImagenFlotante
                    src={pregunta.imagen.trim()}
                    alt={
                      typeof pregunta.imagenAlt === 'string'
                        ? pregunta.imagenAlt
                        : undefined
                    }
                    isMobile={isMobile}
                  />
                </div>
                {renderBotonesTipoImagen()}
              </div>
            ) : (
              <div
                key={texto}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '20px 20px 24px',
                  maxWidth: '520px',
                  margin: '0 auto',
                  width: '100%',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                  animation:
                    'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                }}
              >
                {contadorTipoImagen('center')}
                <h2
                  style={{
                    fontSize: isMobile ? '20px' : '26px',
                    fontWeight: '800',
                    color: '#1a1a1a',
                    lineHeight: '1.3',
                    marginBottom: '10px',
                  }}
                >
                  {texto}
                </h2>
                {subtexto ? (
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#888',
                      lineHeight: '1.6',
                      marginBottom: '0',
                    }}
                  >
                    {subtexto}
                  </p>
                ) : null}
                <AnimHormigueo color={primario} />
                {renderBotonesTipoImagen()}
              </div>
            )
          ) : esTipoPersonaje ? (
            isPersonajeStacked ? (
              <div
                key={texto}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  maxWidth: 'min(480px, 100%)',
                  margin: '0 auto',
                  padding: '24px 20px 28px',
                  textAlign: 'center',
                  alignItems: 'center',
                  boxSizing: 'border-box',
                  minWidth: 0,
                  animation:
                    'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                }}
              >
                {contadorTipoImagen('center')}
                <h2
                  style={{
                    fontSize: '20px',
                    fontWeight: '800',
                    color: '#1a1a1a',
                    lineHeight: '1.3',
                    marginBottom: '10px',
                  }}
                >
                  {texto}
                </h2>
                {subtexto ? (
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#888',
                      lineHeight: '1.6',
                      marginBottom: '0',
                    }}
                  >
                    {subtexto}
                  </p>
                ) : null}
                {pregunta.animacion === 'palpitaciones' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    {typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={isPersonajeStacked}
                      />
                    ) : (
                      <AnimPalpitaciones />
                    )}
                  </div>
                ) : pregunta.animacion === 'fatiga' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    {typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={isPersonajeStacked}
                      />
                    ) : (
                      <AnimFatiga color={primario} />
                    )}
                  </div>
                ) : pregunta.animacion === 'laboratorio' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    <AnimLaboratorio color={primario} />
                  </div>
                ) : pregunta.animacion === 'aura' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    <AnimAura imagen={pregunta.imagen} />
                  </div>
                ) : pregunta.animacion === 'calendario' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    <AnimCalendario color={primario} />
                  </div>
                ) : pregunta.animacion === 'palabras' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    {typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={isPersonajeStacked}
                      />
                    ) : (
                      <AnimPalabras color={primario} />
                    )}
                  </div>
                ) : pregunta.animacion === 'olvido' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    <AnimOlvido imagen={pregunta.imagen} />
                  </div>
                ) : pregunta.animacion === 'sueno' ? (
                  <div style={{ marginTop: '12px', width: '100%' }}>
                    {typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={isPersonajeStacked}
                      />
                    ) : (
                      <AnimSueno
                        color={primario}
                        isMobile={isPersonajeStacked}
                      />
                    )}
                  </div>
                ) : null}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: opciones.length === 2 ? 'column' : 'row',
                    gap: opciones.length === 2 ? '12px' : '14px',
                    width: '100%',
                    maxWidth: '100%',
                    margin: '20px auto 0',
                    boxSizing: 'border-box',
                    alignItems: 'stretch',
                    minWidth: 0,
                  }}
                >
                  {opciones.map((opcion, i) => {
                    const estaSeleccionado = seleccionado === i
                    const fontSize =
                      opciones.length === 2
                        ? isMobile
                          ? denseLabels
                            ? '12px'
                            : '14px'
                          : '14px'
                        : isMobile
                          ? denseLabels
                            ? '12px'
                            : '16px'
                          : '16px'
                    const letterSpacing =
                      opciones.length === 2 ? '1.2px' : '2px'
                    const staggerMs = 45 + i * 42
                    return (
                      <button
                        key={`${i}-${opcion.texto}`}
                        type="button"
                        onClick={() => handleSeleccionar(opcion, i)}
                        style={{
                          position: 'relative',
                          flex: opciones.length === 2 ? 'none' : 1,
                          minWidth: 0,
                          width: opciones.length === 2 ? '100%' : undefined,
                          minHeight: '56px',
                          display: 'flex',
                          alignItems: 'center',
                          border: estaSeleccionado
                            ? '2px solid rgba(255,255,255,0.95)'
                            : '2px solid transparent',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          backgroundColor: estaSeleccionado
                            ? 'rgba(255,255,255,0.97)'
                            : primario,
                          transition:
                            'background-color 0.22s ease, border 0.22s ease, box-shadow 0.22s ease',
                          animation: estaSeleccionado
                            ? 'btnMarcar 0.45s ease forwards'
                            : `opcionEntrar 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms backwards`,
                          boxShadow: estaSeleccionado
                            ? `0 4px 20px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.35) inset`
                            : 'none',
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                        }}
                        onMouseOver={(e) => {
                          if (seleccionado !== i) {
                            e.currentTarget.style.filter = 'brightness(0.9)'
                          }
                        }}
                        onMouseOut={(e) => {
                          if (seleccionado !== i) {
                            e.currentTarget.style.filter = 'brightness(1)'
                          }
                        }}
                      >
                        {estaSeleccionado ? (
                          <span
                            aria-hidden
                            style={{
                              position: 'absolute',
                              left: 0,
                              top: '10%',
                              bottom: '10%',
                              width: '4px',
                              background: 'rgba(255,255,255,0.95)',
                              borderRadius: '0 3px 3px 0',
                              transformOrigin: 'center left',
                              animation: 'selBorde 0.32s ease forwards',
                              pointerEvents: 'none',
                            }}
                          />
                        ) : null}
                        <span
                          style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding:
                              opciones.length === 2
                                ? '0 14px'
                                : '0 18px',
                            color: estaSeleccionado ? primario : '#fff',
                            fontSize,
                            fontWeight: '800',
                            letterSpacing,
                            textTransform: 'uppercase',
                            textAlign: 'center',
                            lineHeight: 1.35,
                            transition: 'color 0.2s ease',
                          }}
                        >
                          {opcion.texto}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {renderBarraNivelYContinuar()}
                {sintomasPersonaje.length > 0 ? (
                  <div
                    style={{
                      marginTop: '24px',
                      width: '100%',
                      maxWidth: '100%',
                      textAlign: 'left',
                      boxSizing: 'border-box',
                      minWidth: 0,
                    }}
                  >
                    {sintomasPersonaje.map((s, i) => (
                      <p
                        key={`${i}-${s.slice(0, 24)}`}
                        style={{
                          fontSize: '13px',
                          color: '#555',
                          padding: '6px 0',
                          borderBottom:
                            i < sintomasPersonaje.length - 1
                              ? '0.5px solid #e0e0e0'
                              : 'none',
                          lineHeight: '1.5',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '8px',
                          margin: 0,
                        }}
                      >
                        <span
                          style={{
                            color: primario,
                            fontWeight: '800',
                            flexShrink: 0,
                            marginTop: '1px',
                          }}
                        >
                          ·
                        </span>
                        {s}
                      </p>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <div
                key={texto}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '48px',
                  maxWidth: '900px',
                  margin: '0 auto',
                  padding: '32px 40px',
                  width: '100%',
                  minWidth: 0,
                  boxSizing: 'border-box',
                  textAlign: 'left',
                  animation:
                    'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
                }}
              >
                <div style={{ flex: '0 0 auto', minWidth: 0 }}>
                  {pregunta.animacion === 'palpitaciones' ? (
                    typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={isPersonajeStacked}
                      />
                    ) : (
                      <AnimPalpitaciones />
                    )
                  ) : pregunta.animacion === 'fatiga' ? (
                    typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={false}
                      />
                    ) : (
                      <AnimFatiga color={primario} />
                    )
                  ) : pregunta.animacion === 'laboratorio' ? (
                    <AnimLaboratorio color={primario} />
                  ) : pregunta.animacion === 'aura' ? (
                    <AnimAura imagen={pregunta.imagen} />
                  ) : pregunta.animacion === 'calendario' ? (
                    <AnimCalendario color={primario} />
                  ) : pregunta.animacion === 'palabras' ? (
                    typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={isPersonajeStacked}
                      />
                    ) : (
                      <AnimPalabras color={primario} />
                    )
                  ) : pregunta.animacion === 'olvido' ? (
                    <AnimOlvido imagen={pregunta.imagen} />
                  ) : pregunta.animacion === 'sueno' ? (
                    typeof pregunta.imagen === 'string' &&
                    pregunta.imagen.trim() ? (
                      <AnimPersonajeImagenFlotante
                        src={pregunta.imagen.trim()}
                        alt={
                          typeof pregunta.imagenAlt === 'string'
                            ? pregunta.imagenAlt
                            : undefined
                        }
                        isMobile={false}
                      />
                    ) : (
                      <AnimSueno color={primario} isMobile={false} />
                    )
                  ) : null}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {contadorTipoImagen('flex-start')}
                  <h2
                    style={{
                      fontSize: '26px',
                      fontWeight: '800',
                      color: '#1a1a1a',
                      lineHeight: '1.3',
                      marginBottom: '10px',
                      textAlign: 'left',
                    }}
                  >
                    {texto}
                  </h2>
                  {subtexto ? (
                    <p
                      style={{
                        fontSize: '12px',
                        color: '#888',
                        lineHeight: '1.6',
                        marginBottom: '0',
                        textAlign: 'left',
                      }}
                    >
                      {subtexto}
                    </p>
                  ) : null}
                  <div
                    style={{
                      display: 'flex',
                      gap: '14px',
                      width: '100%',
                      maxWidth: '100%',
                      minWidth: 0,
                      margin: '20px 0 0',
                      boxSizing: 'border-box',
                    }}
                  >
                    {opciones.map((opcion, i) => {
                      const estaSeleccionado = seleccionado === i
                      const fontSize = denseLabels ? '14px' : '16px'
                      const staggerMs = 45 + i * 42
                      return (
                        <button
                          key={`${i}-${opcion.texto}`}
                          type="button"
                          onClick={() => handleSeleccionar(opcion, i)}
                          style={{
                            position: 'relative',
                            flex: 1,
                            minWidth: 0,
                            minHeight: '56px',
                            display: 'flex',
                            alignItems: 'center',
                            border: estaSeleccionado
                              ? '2px solid rgba(255,255,255,0.95)'
                              : '2px solid transparent',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            backgroundColor: estaSeleccionado
                              ? 'rgba(255,255,255,0.97)'
                              : primario,
                            transition:
                              'background-color 0.22s ease, border 0.22s ease, box-shadow 0.22s ease',
                            animation: estaSeleccionado
                              ? 'btnMarcar 0.45s ease forwards'
                              : `opcionEntrar 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms backwards`,
                            boxShadow: estaSeleccionado
                              ? `0 4px 20px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.35) inset`
                              : 'none',
                            whiteSpace: 'normal',
                            wordBreak: 'break-word',
                          }}
                          onMouseOver={(e) => {
                            if (seleccionado !== i) {
                              e.currentTarget.style.filter = 'brightness(0.9)'
                            }
                          }}
                          onMouseOut={(e) => {
                            if (seleccionado !== i) {
                              e.currentTarget.style.filter = 'brightness(1)'
                            }
                          }}
                        >
                          {estaSeleccionado ? (
                            <span
                              aria-hidden
                              style={{
                                position: 'absolute',
                                left: 0,
                                top: '10%',
                                bottom: '10%',
                                width: '4px',
                                background: 'rgba(255,255,255,0.95)',
                                borderRadius: '0 3px 3px 0',
                                transformOrigin: 'center left',
                                animation: 'selBorde 0.32s ease forwards',
                                pointerEvents: 'none',
                              }}
                            />
                          ) : null}
                          <span
                            style={{
                              flex: 1,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '0 18px',
                              color: estaSeleccionado ? primario : '#fff',
                              fontSize,
                              fontWeight: '800',
                              letterSpacing: '2px',
                              textTransform: 'uppercase',
                              textAlign: 'center',
                              lineHeight: 1.35,
                              transition: 'color 0.2s ease',
                            }}
                          >
                            {opcion.texto}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  {renderBarraNivelYContinuar()}
                  {sintomasPersonaje.length > 0 ? (
                    <div
                      style={{
                        marginTop: '24px',
                        width: '100%',
                        maxWidth: '360px',
                        textAlign: 'left',
                      }}
                    >
                      {sintomasPersonaje.map((s, i) => (
                        <p
                          key={`${i}-${s.slice(0, 24)}`}
                          style={{
                            fontSize: '13px',
                            color: '#555',
                            padding: '6px 0',
                            borderBottom:
                              i < sintomasPersonaje.length - 1
                                ? '0.5px solid #e0e0e0'
                                : 'none',
                            lineHeight: '1.5',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '8px',
                            margin: 0,
                          }}
                        >
                          <span
                            style={{
                              color: primario,
                              fontWeight: '800',
                              flexShrink: 0,
                              marginTop: '1px',
                            }}
                          >
                            ·
                          </span>
                          {s}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            )
          ) : (
          <div
            key={texto}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              padding: isMobile ? '24px 20px' : '32px 60px',
              gap: isMobile ? '24px' : '60px',
              maxWidth: '1100px',
              margin: '0 auto',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                flex: isMobile ? 'none' : '0 0 38%',
                width: isMobile ? '100%' : 'auto',
                textAlign: isMobile ? 'center' : 'left',
                animation:
                  'bloquePreguntaEntrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
              }}
            >
              {numeroActual != null && totalPreguntas != null ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '16px',
                    justifyContent: isMobile ? 'center' : 'flex-start',
                  }}
                >
                  <span
                    style={{
                      background: primario,
                      color: '#fff',
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '15px',
                      fontWeight: '800',
                      flexShrink: 0,
                    }}
                  >
                    {numeroActual}
                  </span>
                  <span
                    style={{
                      fontSize: '13px',
                      color: '#777',
                      fontWeight: '500',
                    }}
                  >
                    de {totalPreguntas}
                  </span>
                </div>
              ) : null}

              <h2
                style={{
                  fontSize: isMobile ? '20px' : '26px',
                  fontWeight: '800',
                  color: '#1a1a1a',
                  lineHeight: '1.3',
                  marginBottom: '10px',
                }}
              >
                {texto}
              </h2>

              {subtexto ? (
                <p
                  style={{
                    fontSize: '12px',
                    color: '#888',
                    lineHeight: '1.6',
                  }}
                >
                  {subtexto}
                </p>
              ) : null}
            </div>

            <div
              style={{
                flex: isMobile ? 'none' : '0 0 58%',
                width: isMobile ? '100%' : 'auto',
                maxWidth: esTipoIconos
                  ? isMobile
                    ? '500px'
                    : '560px'
                  : isMobile
                    ? '500px'
                    : 'none',
                margin: isMobile ? '0 auto' : '0',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                animation:
                  'bloquePreguntaEntrar 0.52s cubic-bezier(0.22, 1, 0.36, 1) 0.06s both',
              }}
            >
              {esTipoIconos ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: isMobile ? '10px' : '12px',
                    width: '100%',
                  }}
                >
                  {opciones.map((opcion, i) => {
                    const estaSeleccionado = seleccionado === i
                    const iconSize = isMobile ? 84 : 92
                    const iconPad = isMobile ? 2 : 3
                    const btnMinH = isMobile ? 84 : 92
                    const baseShadow = '0 3px 12px rgba(0,0,0,0.12)'
                    const selShadow = '0 6px 24px rgba(15,123,94,0.35)'
                    return (
                      <button
                        key={`${i}-${opcion.texto.slice(0, 28)}`}
                        type="button"
                        onClick={() => handleSeleccionar(opcion, i)}
                        style={{
                          width: '100%',
                          minWidth: 0,
                          minHeight: `${btnMinH}px`,
                          display: 'flex',
                          alignItems: 'stretch',
                          border: estaSeleccionado
                            ? `2px solid ${primario}`
                            : '2px solid transparent',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          marginBottom: 0,
                          backgroundColor: estaSeleccionado
                            ? '#F0FAF7'
                            : primario,
                          transition:
                            'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
                          animation: estaSeleccionado
                            ? 'btnMarcar 0.45s ease forwards'
                            : 'none',
                          boxShadow: estaSeleccionado ? selShadow : baseShadow,
                        }}
                        onMouseOver={(e) => {
                          if (seleccionado !== i) {
                            e.currentTarget.style.transform = 'translateX(6px)'
                            e.currentTarget.style.boxShadow =
                              '0 6px 20px rgba(15,123,94,0.3)'
                          }
                        }}
                        onMouseOut={(e) => {
                          if (seleccionado !== i) {
                            e.currentTarget.style.transform = 'translateX(0)'
                            e.currentTarget.style.boxShadow = baseShadow
                          }
                        }}
                      >
                        <span
                          style={{
                            width: '44px',
                            minWidth: '44px',
                            padding: '0 4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {estaSeleccionado ? (
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke={primario}
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden
                              style={{
                                animation: 'fadeIn 0.2s ease forwards',
                              }}
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <span
                              aria-hidden
                              style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: '2px solid rgba(255,255,255,0.6)',
                              }}
                            />
                          )}
                        </span>

                        <span
                          style={{
                            flex: '1 1 0%',
                            minWidth: 0,
                            display: 'flex',
                            alignItems: 'center',
                            padding: isMobile ? '0 12px' : '0 16px',
                            color: estaSeleccionado ? primario : '#fff',
                            fontSize: isMobile ? '11px' : '12px',
                            fontWeight: estaSeleccionado ? '900' : '800',
                            letterSpacing: isMobile ? '0.6px' : '1.5px',
                            textTransform: 'uppercase',
                            textAlign: 'left',
                            lineHeight: '1.3',
                            overflowWrap: 'anywhere',
                            wordBreak: 'break-word',
                            transition:
                              'color 0.25s ease, font-weight 0.25s ease',
                          }}
                        >
                          {opcion.texto}
                        </span>

                        <span
                          style={{
                            width: `${iconSize}px`,
                            minWidth: `${iconSize}px`,
                            maxWidth: `${iconSize}px`,
                            height: `${iconSize}px`,
                            flex: '0 0 auto',
                            background: '#F0FAF7',
                            borderLeft: `2px solid ${primario}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '0 10px 10px 0',
                            padding: `${iconPad}px`,
                            boxSizing: 'border-box',
                            flexShrink: 0,
                          }}
                        >
                          <img
                            src={opcion.icono}
                            alt=""
                            style={{
                              width: '100%',
                              height: '100%',
                              maxWidth: '100%',
                              maxHeight: '100%',
                              objectFit: 'contain',
                              filter:
                                'drop-shadow(0 2px 4px rgba(15,123,94,0.25))',
                              transform: isMobile
                                ? 'scale(1.52)'
                                : 'scale(1.44)',
                              transformOrigin: 'center center',
                            }}
                          />
                        </span>
                      </button>
                    )
                  })}
                </div>
              ) : (
                opciones.map((opcion, i) => {
                  const estaSeleccionado = seleccionado === i
                  const fontSize = isMobile
                    ? denseLabels
                      ? '11px'
                      : '12px'
                    : '12px'
                  const letterSpacing = isMobile
                    ? denseLabels
                      ? '1.2px'
                      : '1.8px'
                    : '1.8px'
                  const staggerMs = 45 + i * 42

                  return (
                    <button
                      key={`${i}-${opcion.texto.slice(0, 28)}`}
                      type="button"
                      onClick={() => handleSeleccionar(opcion, i)}
                      style={{
                        position: 'relative',
                        width: '100%',
                        minHeight: '56px',
                        display: 'flex',
                        alignItems: 'center',
                        border: estaSeleccionado
                          ? '2px solid rgba(255,255,255,0.95)'
                          : '2px solid transparent',
                        borderRadius: '7px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        backgroundColor: estaSeleccionado
                          ? 'rgba(255,255,255,0.97)'
                          : primario,
                        transition:
                          'background-color 0.22s ease, border 0.22s ease, box-shadow 0.22s ease',
                        animation: estaSeleccionado
                          ? 'btnMarcar 0.45s ease forwards'
                          : `opcionEntrar 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms backwards`,
                        boxShadow: estaSeleccionado
                          ? `0 4px 20px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.35) inset`
                          : 'none',
                      }}
                      onMouseOver={(e) => {
                        if (seleccionado !== i) {
                          e.currentTarget.style.filter = 'brightness(0.9)'
                        }
                      }}
                      onMouseOut={(e) => {
                        if (seleccionado !== i) {
                          e.currentTarget.style.filter = 'brightness(1)'
                        }
                      }}
                    >
                      {estaSeleccionado ? (
                        <span
                          aria-hidden
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: '10%',
                            bottom: '10%',
                            width: '4px',
                            background: 'rgba(255,255,255,0.95)',
                            borderRadius: '0 3px 3px 0',
                            transformOrigin: 'center left',
                            animation: 'selBorde 0.32s ease forwards',
                            pointerEvents: 'none',
                          }}
                        />
                      ) : null}
                      <span
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          padding: isMobile ? '0 18px' : '0 22px',
                          color: estaSeleccionado ? primario : '#fff',
                          fontSize,
                          fontWeight: '800',
                          letterSpacing,
                          textTransform: 'uppercase',
                          textAlign: 'left',
                          lineHeight: '1.3',
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {opcion.texto}
                      </span>
                    </button>
                  )
                })
              )}

              {renderBarraNivelYContinuar()}
            </div>
          </div>
          )}
        </div>

        <p
          style={{
            fontSize: '10px',
            color: '#999',
            textAlign: 'center',
            padding: isMobile ? '12px 20px 20px' : '16px 24px',
            lineHeight: '1.5',
            marginTop: 'auto',
            flexShrink: 0,
          }}
        >
          Si tienes alguna pregunta o deseas un diagnóstico preciso, consulta
          al Dr. Bello. Esto no es una herramienta de autodiagnóstico.
        </p>
      </div>
    </>
  )
}
