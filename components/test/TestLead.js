'use client'

import { useState } from 'react'

import { saveLead } from '@/lib/saveLead'

function correoValido(val) {
  const s = val.trim()
  if (s.length < 5 || s.length > 254) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(s)
}

export default function TestLead({
  data,
  puntaje,
  categoria,
  onSubmit,
  onRegresar: _onRegresar,
}) {
  const [correo, setCorreo] = useState('')
  const [aceptado, setAceptado] = useState(false)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const primario = data?.colorPrimario ?? '#333'

  const handleSubmit = async () => {
    if (!correoValido(correo)) {
      setError('Ingresa un correo electrónico válido')
      return
    }
    if (!aceptado) {
      setError('Debes aceptar los términos para continuar')
      return
    }

    setError('')
    setGuardando(true)

    const email = correo.trim()
    const categoriaResultado =
      categoria?.nivel ?? categoria?.etiqueta ?? null

    try {
      await saveLead({
        email,
        testNombre: data?.id ?? '',
        categoriaResultado,
        puntaje: Number(puntaje) || 0,
      })
    } catch (err) {
      console.error('[TestLead]', err)
    } finally {
      setGuardando(false)
      onSubmit(email)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#DCDCDC',
        backgroundImage:
          'radial-gradient(circle, #AAAAAA 1.5px, transparent 1.5px)',
        backgroundSize: '22px 22px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: primario,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: `0 8px 24px ${primario}44`,
          }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
          </svg>
        </div>

        <h1
          style={{
            fontSize: '28px',
            fontWeight: '800',
            color: '#1a1a1a',
            marginBottom: '12px',
            lineHeight: '1.2',
          }}
        >
          ¡Tus resultados están listos!
        </h1>

        <p
          style={{
            fontSize: '15px',
            color: '#666',
            lineHeight: '1.6',
            maxWidth: '340px',
            margin: '0 auto 32px',
          }}
        >
          Ingresa tu correo electrónico para ver tu resultado y recibir
          orientación personalizada de funciona+
        </p>

        <div
          style={{
            border: `2px solid ${error ? '#C62828' : '#ccc'}`,
            borderRadius: '10px',
            background: '#fff',
            marginBottom: '16px',
            overflow: 'hidden',
            transition: 'border-color 0.2s',
          }}
        >
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            name="email"
            spellCheck={false}
            placeholder="tu.correo@ejemplo.com"
            aria-label="Correo electrónico"
            value={correo}
            onChange={(e) => {
              setCorreo(e.target.value)
              setError('')
            }}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              border: 'none',
              outline: 'none',
              padding: '0 16px',
              fontSize: '16px',
              color: '#1a1a1a',
              background: 'transparent',
              height: '52px',
              fontWeight: '500',
            }}
          />
        </div>

        {error ? (
          <p
            style={{
              fontSize: '12px',
              color: '#C62828',
              marginBottom: '12px',
              textAlign: 'left',
            }}
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '28px',
            textAlign: 'left',
          }}
        >
          <div
            role="checkbox"
            aria-checked={aceptado}
            tabIndex={0}
            onClick={() => setAceptado(!aceptado)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault()
                setAceptado(!aceptado)
              }
            }}
            style={{
              width: '22px',
              height: '22px',
              minWidth: '22px',
              borderRadius: '5px',
              border: `2px solid ${aceptado ? primario : '#ccc'}`,
              background: aceptado ? primario : '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              marginTop: '1px',
              transition: 'all 0.2s',
            }}
          >
            {aceptado ? (
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : null}
          </div>
          <p
            style={{
              fontSize: '12px',
              color: '#666',
              lineHeight: '1.6',
              margin: 0,
            }}
          >
            Al registrarme acepto que funciona+ pueda contactarme por correo
            electrónico para orientarme sobre mis resultados. Mis datos no
            serán compartidos con terceros.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={guardando}
          style={{
            width: '100%',
            padding: '16px',
            background: primario,
            border: 'none',
            borderRadius: '10px',
            color: '#fff',
            fontSize: '15px',
            fontWeight: '800',
            letterSpacing: '1px',
            cursor: guardando ? 'wait' : 'pointer',
            textTransform: 'uppercase',
            boxShadow: `0 6px 20px ${primario}44`,
            transition: 'filter 0.2s, transform 0.2s, opacity 0.2s',
            opacity: guardando ? 0.85 : 1,
          }}
          onMouseOver={(e) => {
            if (guardando) return
            e.currentTarget.style.filter = 'brightness(0.9)'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.filter = 'brightness(1)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          {guardando ? 'Guardando…' : 'Ver mis resultados'}
        </button>

        <button
          type="button"
          onClick={() => onSubmit('')}
          disabled={guardando}
          style={{
            marginTop: '14px',
            background: 'transparent',
            border: 'none',
            color: '#888',
            fontSize: '13px',
            fontWeight: '600',
            cursor: guardando ? 'not-allowed' : 'pointer',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
            padding: '8px 12px',
            opacity: guardando ? 0.6 : 1,
          }}
        >
          Saltar y ver mis resultados
        </button>

        <p
          style={{
            fontSize: '10px',
            color: '#aaa',
            marginTop: '20px',
            lineHeight: '1.5',
          }}
        >
          *Este test es orientativo y no reemplaza una consulta médica
          profesional. Tus datos (incluido tu correo) se usan solo para
          coordinar orientación y seguimiento con funciona+.
        </p>
      </div>
    </div>
  )
}
