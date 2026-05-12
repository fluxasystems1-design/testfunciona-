'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const ICONOS = ['🧠', '💡', '📖', '⏰', '🔑', '⭐']

function generarTablero() {
  const pares = [...ICONOS, ...ICONOS]
  for (let i = pares.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pares[i], pares[j]] = [pares[j], pares[i]]
  }
  return pares.map((icono, i) => ({
    id: i,
    icono,
    volteada: false,
    encontrada: false,
  }))
}

function safeVibrate(pattern) {
  if (typeof navigator === 'undefined' || !navigator.vibrate) return
  try {
    navigator.vibrate(pattern)
  } catch {
    /* noop */
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fn = () => setReduced(mq.matches)
    fn()
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return reduced
}

function playBeep(audioCtx, freq, duration = 0.07, gain = 0.07) {
  if (!audioCtx) return
  const o = audioCtx.createOscillator()
  const g = audioCtx.createGain()
  o.type = 'sine'
  o.frequency.setValueAtTime(freq, audioCtx.currentTime)
  g.gain.setValueAtTime(gain, audioCtx.currentTime)
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)
  o.connect(g)
  g.connect(audioCtx.destination)
  o.start()
  o.stop(audioCtx.currentTime + duration)
}

const GAME_STYLES = `
  .mg-root { touch-action: manipulation; }
  .mg-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(10px, 2.8vw, 14px);
    width: 100%;
    position: relative;
  }
  .mg-overlay {
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.35);
    border-radius: 12px;
    z-index: 2;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  .mg-overlay--on { opacity: 1; }
  .mg-card-scene {
    aspect-ratio: 1;
    min-height: 52px;
    perspective: 900px;
    width: 100%;
  }
  .mg-card-btn {
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    display: block;
    -webkit-tap-highlight-color: transparent;
  }
  .mg-card-btn:disabled {
    cursor: default;
  }
  .mg-flip {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 14px;
  }
  .mg-flip--on {
    transform: rotateY(180deg);
  }
  .mg-face {
    position: absolute;
    inset: 0;
    border-radius: 14px;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
  .mg-face--back {
    transform: rotateY(0deg);
    background-size: 10px 10px;
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,0.12),
      inset 0 -2px 8px rgba(0,0,0,0.18),
      0 4px 14px rgba(0,0,0,0.12);
  }
  .mg-face--front {
    transform: rotateY(180deg);
    background: #fff;
    font-size: clamp(22px, 7vw, 30px);
    box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  }
  .mg-flip--shake {
    animation: mgShake 0.5s ease-in-out both;
  }
  .mg-flip--match {
    animation: mgMatchPulse 0.45s ease both;
  }
  .mg-flip--found .mg-face--front {
    animation: mgFoundGlow 0.55s ease both;
  }
  @keyframes mgShake {
    0%, 100% { transform: rotateY(180deg) translateX(0); }
    20% { transform: rotateY(180deg) translateX(-5px); }
    40% { transform: rotateY(180deg) translateX(5px); }
    60% { transform: rotateY(180deg) translateX(-4px); }
    80% { transform: rotateY(180deg) translateX(4px); }
  }
  @keyframes mgMatchPulse {
    0% { transform: rotateY(180deg) scale(1); }
    40% { transform: rotateY(180deg) scale(1.06); }
    100% { transform: rotateY(180deg) scale(1); }
  }
  @keyframes mgFoundGlow {
    0% { box-shadow: 0 2px 10px rgba(0,0,0,0.08); }
    50% { box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.35), 0 4px 16px rgba(0,0,0,0.1); }
    100% { box-shadow: 0 2px 10px rgba(0,0,0,0.08); }
  }
  .mg-card-enter {
    animation: mgCardIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes mgCardIn {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.94);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  .mg-timer-pulse {
    animation: mgTimerPulse 1s ease-in-out infinite;
  }
  @keyframes mgTimerPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.04); opacity: 0.92; }
  }
  @keyframes mgConfettiFall {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
  .mg-confetti {
    position: fixed;
    width: 8px;
    height: 12px;
    top: -20px;
    left: var(--mg-x, 50%);
    animation: mgConfettiFall var(--mg-dur, 2.8s) linear forwards;
    animation-delay: var(--mg-delay, 0s);
    border-radius: 2px;
    z-index: 50;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .mg-flip { transition-duration: 0.12s; }
    .mg-flip--shake { animation: none; }
    .mg-flip--match { animation: none; }
    .mg-flip--found .mg-face--front { animation: none; }
    .mg-card-enter { animation: mgCardInReduced 0.25s ease both; }
    @keyframes mgCardInReduced {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .mg-timer-pulse { animation: none; }
    .mg-confetti { display: none; }
  }
`

export default function MemoryGame({ colorPrimario, onTerminar }) {
  const reducedMotion = useReducedMotion()
  const [cartas, setCartas] = useState(() => generarTablero())
  const [seleccionadas, setSeleccionadas] = useState([])
  const [pares, setPares] = useState(0)
  const [segundos, setSegundos] = useState(60)
  const [bloqueado, setBloqueado] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [shakePair, setShakePair] = useState(null)
  const [celebratePair, setCelebratePair] = useState(null)
  const [sonidoOn, setSonidoOn] = useState(false)

  const audioCtxRef = useRef(null)
  const paresRef = useRef(0)
  const segundosRef = useRef(60)
  const finalizadoRef = useRef(false)

  const ensureAudio = useCallback(async () => {
    if (typeof window === 'undefined') return null
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return null
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctx()
    }
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        /* noop */
      }
    }
    return ctx
  }, [])

  const playIfSound = useCallback(
    async (fn) => {
      if (!sonidoOn) return
      const ctx = await ensureAudio()
      if (ctx) fn(ctx)
    },
    [sonidoOn, ensureAudio]
  )

  useEffect(() => {
    paresRef.current = pares
  }, [pares])

  useEffect(() => {
    segundosRef.current = segundos
  }, [segundos])

  const finalizarJuego = useCallback((paresEncontrados, timeout = false) => {
    if (finalizadoRef.current) return
    finalizadoRef.current = true
    setTerminado(true)
    const tRest = timeout ? 0 : segundosRef.current
    let puntaje
    if (paresEncontrados === 6 && tRest >= 30) {
      puntaje = 0
    } else if (paresEncontrados === 6 && tRest < 30) {
      puntaje = 2
    } else {
      puntaje = 4
    }
    setResultado({ puntaje, paresEncontrados: paresEncontrados, timeout })
  }, [])

  useEffect(() => {
    if (terminado) return
    if (segundos <= 0) {
      finalizarJuego(paresRef.current, true)
      return
    }
    const t = setTimeout(() => setSegundos((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [segundos, terminado, finalizarJuego])

  const handleCarta = useCallback(
    (carta) => {
      if (bloqueado || carta.volteada || carta.encontrada || terminado) return

      if (seleccionadas.length === 0) {
        playIfSound((ctx) => playBeep(ctx, 520, 0.04, 0.05))
        setCartas((prev) =>
          prev.map((c) => (c.id === carta.id ? { ...c, volteada: true } : c))
        )
        setSeleccionadas([carta])
        return
      }

      const first = seleccionadas[0]
      if (first.id === carta.id) return

      setBloqueado(true)
      setCartas((prev) =>
        prev.map((c) => (c.id === carta.id ? { ...c, volteada: true } : c))
      )
      setSeleccionadas([])

      if (first.icono === carta.icono) {
        safeVibrate(18)
        playIfSound((ctx) => {
          playBeep(ctx, 660, 0.06, 0.07)
          window.setTimeout(() => playBeep(ctx, 880, 0.08, 0.06), 70)
        })
        setCelebratePair([first.id, carta.id])
        const delay = reducedMotion ? 120 : 440
        window.setTimeout(() => {
          setCartas((prev) =>
            prev.map((c) =>
              c.icono === first.icono
                ? { ...c, encontrada: true, volteada: true }
                : c
            )
          )
          setCelebratePair(null)
          setPares((p) => {
            const np = p + 1
            if (np === 6) {
              window.setTimeout(() => finalizarJuego(np, false), 80)
            }
            return np
          })
          setBloqueado(false)
        }, delay)
      } else {
        safeVibrate([35, 40, 35])
        playIfSound((ctx) => {
          playBeep(ctx, 180, 0.1, 0.08)
          window.setTimeout(() => playBeep(ctx, 140, 0.1, 0.07), 90)
        })
        setShakePair([first.id, carta.id])
        const delay = reducedMotion ? 380 : 620
        window.setTimeout(() => {
          setCartas((prev) =>
            prev.map((c) =>
              c.id === first.id || c.id === carta.id
                ? { ...c, volteada: false }
                : c
            )
          )
          setShakePair(null)
          setBloqueado(false)
        }, delay)
      }
    },
    [
      bloqueado,
      seleccionadas,
      terminado,
      finalizarJuego,
      playIfSound,
      reducedMotion,
    ]
  )

  const timerColor = segundos <= 10 ? '#dc2626' : colorPrimario
  const porcentaje = (segundos / 60) * 100

  const backPattern = `repeating-linear-gradient(
    135deg,
    rgba(255,255,255,0.07) 0px,
    rgba(255,255,255,0.07) 2px,
    transparent 2px,
    transparent 6px
  ), linear-gradient(145deg, ${colorPrimario} 0%, color-mix(in srgb, ${colorPrimario} 65%, #000) 100%)`

  if (terminado && resultado) {
    const mensajes = {
      0: {
        titulo: '¡Memoria excelente!',
        sub: 'Encontraste todos los pares rápidamente.',
        emoji: '🧠✨',
      },
      2: {
        titulo: 'Buena memoria',
        sub: 'Lo lograste, aunque tomaste un poco más de tiempo.',
        emoji: '👍',
      },
      4: {
        titulo: 'Memoria con señales',
        sub: 'No completaste todos los pares a tiempo.',
        emoji: '⚠️',
      },
    }
    const msg = mensajes[resultado.puntaje]
    const showConfetti = resultado.puntaje <= 2 && !reducedMotion
    const confettiPieces = showConfetti
      ? Array.from({ length: 28 }, (_, i) => ({
          id: i,
          x: `${5 + (i * 3.3) % 90}%`,
          delay: `${(i % 10) * 0.08}s`,
          dur: `${2.2 + (i % 5) * 0.25}s`,
          bg: ['#22c55e', '#86efac', '#fbbf24', '#38bdf8', '#a78bfa'][i % 5],
        }))
      : []

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          padding: '32px 20px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <style>{GAME_STYLES}</style>
        <style>{`
          @keyframes mgResultIn {
            from { opacity: 0; transform: translateY(24px) scale(0.96); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes mgEmojiPop {
            0% { transform: scale(0.6); opacity: 0; }
            55% { transform: scale(1.12); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
        {confettiPieces.map((p) => (
          <div
            key={p.id}
            className="mg-confetti"
            style={{
              ['--mg-x']: p.x,
              ['--mg-delay']: p.delay,
              ['--mg-dur']: p.dur,
              background: p.bg,
            }}
          />
        ))}
        <div
          style={{
            animation: reducedMotion
              ? 'none'
              : 'mgResultIn 0.55s cubic-bezier(0.22,1,0.36,1) both',
            maxWidth: '400px',
          }}
        >
          <p
            style={{
              fontSize: '52px',
              margin: '0 0 16px',
              animation: reducedMotion
                ? 'none'
                : 'mgEmojiPop 0.65s cubic-bezier(0.34,1.56,0.64,1) 0.1s both',
            }}
          >
            {msg.emoji}
          </p>
          <h2
            style={{
              fontSize: '22px',
              fontWeight: '800',
              color: colorPrimario,
              margin: '0 0 8px',
            }}
          >
            {msg.titulo}
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: '#555',
              margin: '0 0 8px',
            }}
          >
            {msg.sub}
          </p>
          <p
            style={{
              fontSize: '13px',
              color: '#888',
              margin: '0 0 28px',
            }}
          >
            Pares encontrados: {resultado.paresEncontrados} de 6
          </p>
          <button
            type="button"
            onClick={() => onTerminar(resultado.puntaje)}
            style={{
              background: colorPrimario,
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              padding: '14px 36px',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
              letterSpacing: '0.3px',
              boxShadow: `0 8px 24px color-mix(in srgb, ${colorPrimario} 40%, transparent)`,
              transition: 'transform 0.2s ease, filter 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.filter = 'brightness(1.05)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.filter = 'brightness(1)'
            }}
          >
            Continuar con el test →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="mg-root"
      style={{
        padding: '20px 16px 32px',
        maxWidth: '480px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <style>{GAME_STYLES}</style>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          marginBottom: '8px',
        }}
      >
        <button
          type="button"
          onClick={() => {
            setSonidoOn((v) => !v)
            if (!sonidoOn) ensureAudio()
          }}
          style={{
            fontSize: '12px',
            fontWeight: '700',
            color: colorPrimario,
            background: 'rgba(255,255,255,0.85)',
            border: `1px solid color-mix(in srgb, ${colorPrimario} 25%, transparent)`,
            borderRadius: '99px',
            padding: '6px 12px',
            cursor: 'pointer',
          }}
        >
          {sonidoOn ? '🔊 Sonido on' : '🔇 Sonido off'}
        </button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <p
          style={{
            fontSize: '12px',
            fontWeight: '700',
            color: colorPrimario,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            margin: '0 0 6px',
          }}
        >
          Prueba cognitiva
        </p>
        <h2
          style={{
            fontSize: '18px',
            fontWeight: '800',
            color: '#1a1a1a',
            margin: '0 0 4px',
            lineHeight: 1.3,
          }}
        >
          Encuentra todos los pares
        </h2>
        <p
          style={{
            fontSize: '13px',
            color: '#666',
            margin: 0,
          }}
        >
          Memoriza y empareja las cartas lo más rápido que puedas
        </p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
          }}
        >
          <span style={{ fontSize: '13px', color: '#666' }}>
            Tiempo restante
          </span>
          <span
            className={segundos <= 10 && !reducedMotion ? 'mg-timer-pulse' : ''}
            style={{
              fontSize: '16px',
              fontWeight: '800',
              color: timerColor,
              transition: 'color 0.35s ease',
              display: 'inline-block',
            }}
          >
            {segundos}s
          </span>
        </div>
        <div
          style={{
            height: '8px',
            background: '#e8ebe9',
            borderRadius: '99px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${porcentaje}%`,
              background: `linear-gradient(90deg, color-mix(in srgb, ${timerColor} 80%, #fff), ${timerColor})`,
              borderRadius: '99px',
              transition: 'width 1s linear, background 0.35s ease',
            }}
          />
        </div>
      </div>

      <p
        style={{
          textAlign: 'center',
          fontSize: '13px',
          color: '#888',
          margin: '0 0 16px',
        }}
      >
        Pares encontrados:{' '}
        <strong style={{ color: colorPrimario }}>{pares}</strong> de 6
      </p>

      <div className="mg-grid">
        <div
          className={`mg-overlay ${bloqueado ? 'mg-overlay--on' : ''}`}
          aria-hidden
        />
        {cartas.map((carta, index) => {
          const flipped = carta.volteada || carta.encontrada
          const shaking =
            shakePair &&
            (carta.id === shakePair[0] || carta.id === shakePair[1])
          const celebrating =
            celebratePair &&
            (carta.id === celebratePair[0] || carta.id === celebratePair[1])
          const flipClass = [
            'mg-flip',
            flipped ? 'mg-flip--on' : '',
            shaking ? 'mg-flip--shake' : '',
            celebrating ? 'mg-flip--match' : '',
            carta.encontrada ? 'mg-flip--found' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <div
              key={carta.id}
              className="mg-card-scene mg-card-enter"
              style={{
                animationDelay: reducedMotion ? '0s' : `${index * 38}ms`,
              }}
            >
              <button
                type="button"
                className="mg-card-btn"
                disabled={carta.encontrada || bloqueado}
                onClick={() => handleCarta(carta)}
                aria-label={
                  carta.encontrada
                    ? 'Par encontrado'
                    : flipped
                      ? `Carta: ${carta.icono}`
                      : 'Carta boca abajo'
                }
              >
                <div className={flipClass}>
                  <div
                    className="mg-face mg-face--back"
                    style={{
                      backgroundImage: backPattern,
                      border: `2px solid color-mix(in srgb, ${colorPrimario} 35%, #fff)`,
                    }}
                  />
                  <div
                    className="mg-face mg-face--front"
                    style={{
                      border: carta.encontrada
                        ? `2px solid ${colorPrimario}`
                        : '2px solid #e8ebe9',
                    }}
                  >
                    {carta.icono}
                  </div>
                </div>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
