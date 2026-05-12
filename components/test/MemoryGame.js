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

export default function MemoryGame({ colorPrimario, onTerminar }) {
  const [cartas, setCartas] = useState(() => generarTablero())
  const [seleccionadas, setSeleccionadas] = useState([])
  const [pares, setPares] = useState(0)
  const [segundos, setSegundos] = useState(60)
  const [bloqueado, setBloqueado] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const [resultado, setResultado] = useState(null)

  const paresRef = useRef(0)
  const segundosRef = useRef(60)
  const finalizadoRef = useRef(false)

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

  function handleCarta(carta) {
    if (bloqueado || carta.volteada || carta.encontrada || terminado) return
    const nuevas = cartas.map((c) =>
      c.id === carta.id ? { ...c, volteada: true } : c
    )
    setCartas(nuevas)
    const sel = [...seleccionadas, carta]
    if (sel.length === 2) {
      setBloqueado(true)
      setSeleccionadas([])
      if (sel[0].icono === sel[1].icono) {
        const confirmadas = nuevas.map((c) =>
          c.icono === sel[0].icono ? { ...c, encontrada: true } : c
        )
        setCartas(confirmadas)
        const nuevosPares = pares + 1
        setPares(nuevosPares)
        setBloqueado(false)
        if (nuevosPares === 6) finalizarJuego(nuevosPares, false)
      } else {
        window.setTimeout(() => {
          setCartas((prev) =>
            prev.map((c) =>
              c.id === sel[0].id || c.id === sel[1].id
                ? { ...c, volteada: false }
                : c
            )
          )
          setBloqueado(false)
        }, 900)
      }
    } else {
      setSeleccionadas(sel)
    }
  }

  const timerColor = segundos <= 10 ? '#dc2626' : colorPrimario
  const porcentaje = (segundos / 60) * 100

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
          animation: 'entrarAbajo 0.5s ease both',
        }}
      >
        <p style={{ fontSize: '48px', margin: '0 0 16px' }}>{msg.emoji}</p>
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
            margin: '0 0 32px',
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
          }}
        >
          Continuar con el test →
        </button>
      </div>
    )
  }

  return (
    <div
      style={{
        padding: '20px 16px 32px',
        maxWidth: '480px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        @keyframes voltear {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @keyframes encontrada {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        @keyframes entrarAbajo {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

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
            style={{
              fontSize: '16px',
              fontWeight: '800',
              color: timerColor,
              transition: 'color 0.3s',
            }}
          >
            {segundos}s
          </span>
        </div>
        <div
          style={{
            height: '6px',
            background: '#eee',
            borderRadius: '99px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${porcentaje}%`,
              background: timerColor,
              borderRadius: '99px',
              transition: 'width 1s linear, background 0.3s',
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

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '10px',
          width: '100%',
        }}
      >
        {cartas.map((carta) => (
          <button
            key={carta.id}
            type="button"
            onClick={() => handleCarta(carta)}
            style={{
              aspectRatio: '1',
              borderRadius: '12px',
              border: carta.encontrada
                ? `2px solid ${colorPrimario}`
                : '2px solid #e0e0e0',
              background:
                carta.volteada || carta.encontrada
                  ? carta.encontrada
                    ? `${colorPrimario}18`
                    : '#fff'
                  : colorPrimario,
              fontSize: carta.volteada || carta.encontrada ? '28px' : '0px',
              cursor: carta.encontrada ? 'default' : 'pointer',
              transition: 'all 0.3s ease',
              animation: carta.encontrada ? 'encontrada 0.4s ease' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow:
                carta.volteada || carta.encontrada
                  ? '0 2px 8px rgba(0,0,0,0.08)'
                  : '0 2px 6px rgba(0,0,0,0.15)',
              minWidth: 0,
            }}
          >
            {carta.volteada || carta.encontrada ? carta.icono : ''}
          </button>
        ))}
      </div>
    </div>
  )
}
