'use client'

import { useEffect, useState } from 'react'
import TestProgress from './TestProgress'

const TOTAL_FLUJO_MACRO = 5
const PASO_RESULTADO_INDEX = 4

function colorCategoriaFromScore(puntajeTotal) {
  const p = Number(puntajeTotal) || 0
  if (p >= 14) return '#C62828'
  if (p >= 7) return '#E08010'
  return '#2E7D32'
}

function WaIcon20() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.56 4.14 1.539 5.878L.057 23.428a.5.5 0 0 0 .515.572l5.763-1.467A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.894a9.875 9.875 0 0 1-5.032-1.374l-.36-.214-3.733.951.98-3.635-.235-.374A9.866 9.866 0 0 1 2.106 12C2.106 6.535 6.535 2.106 12 2.106S21.894 6.535 21.894 12 17.465 21.894 12 21.894z" />
    </svg>
  )
}

const RESULT_STYLES = (
  <style>{`
    @keyframes entrarArriba {
      from { opacity: 0; transform: translateY(-20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes entrarAbajo {
      from { opacity: 0; transform: translateY(30px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes entrarEscala {
      from { opacity: 0; transform: scale(0.85); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes entrarIzquierda {
      from { opacity: 0; transform: translateX(-30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes entrarDerecha {
      from { opacity: 0; transform: translateX(30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes girarDial {
      from { opacity: 0; transform: rotate(-8deg) scale(0.9); }
      to   { opacity: 1; transform: rotate(0deg) scale(1); }
    }
    @keyframes pulsarBotonWa {
      0%   { box-shadow: 0 6px 20px rgba(37,211,102,0.35); }
      50%  { box-shadow: 0 6px 32px rgba(37,211,102,0.6); }
      100% { box-shadow: 0 6px 20px rgba(37,211,102,0.35); }
    }
    @keyframes arcoCrecer {
      from { stroke-dasharray: 0 600; }
      to   { stroke-dasharray: var(--arco-final) 600; }
    }
    @keyframes numerosAparecer {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes numerosAparecerTenue {
      from { opacity: 0; }
      to   { opacity: 0.4; }
    }
  `}</style>
)

function DialNumerico({
  puntajeTotal,
  colorCategoria,
  nivelLabel,
  size,
  cx,
  rNum,
  rArc,
  strokeW,
  fontNum,
  scoreFont,
  arcFinalDash,
  marginTopDial,
}) {
  const capped = Math.max(0, Math.min(20, Number(puntajeTotal) || 0))
  const total = 12
  const startAngle = Math.PI * 0.75
  const endAngle = Math.PI * 2.25
  const numerosActivos = Math.ceil((capped / 20) * 13)

  return (
    <div
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        margin: `${marginTopDial}px auto 0`,
        animation:
          'girarDial 0.8s cubic-bezier(0.34,1.56,0.64,1) 0.4s both',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden
        style={{ display: 'block' }}
      >
        {Array.from({ length: 13 }, (_, i) => {
          const angle = startAngle + (i / total) * (endAngle - startAngle)
          const x = cx + rNum * Math.cos(angle)
          const y = cx + rNum * Math.sin(angle)
          const activo = i < numerosActivos
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={fontNum}
              fontWeight={activo ? '800' : '400'}
              fill={activo ? colorCategoria : '#bbb'}
              style={{
                cursor: 'default',
                animation: `${activo ? 'numerosAparecer' : 'numerosAparecerTenue'} 0.3s ease ${0.6 + i * 0.04}s both`,
              }}
            >
              {i + 1}
            </text>
          )
        })}

        <circle
          cx={cx}
          cy={cx}
          r={rArc}
          fill="none"
          stroke="#eee"
          strokeWidth={strokeW}
          strokeDasharray="400 600"
          strokeDashoffset="-135"
          strokeLinecap="round"
        />

        <circle
          cx={cx}
          cy={cx}
          r={rArc}
          fill="none"
          stroke={colorCategoria}
          strokeWidth={strokeW}
          strokeDasharray={`${arcFinalDash} 600`}
          strokeDashoffset="-135"
          strokeLinecap="round"
          style={{
            '--arco-final': String(arcFinalDash),
            animation: 'arcoCrecer 1.2s ease 0.8s both',
          }}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          animation:
            'entrarEscala 0.6s cubic-bezier(0.34,1.56,0.64,1) 1s both',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            color: '#aaa',
            fontWeight: '700',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            margin: '0 0 4px',
          }}
        >
          Resultado
        </p>
        <p
          style={{
            fontSize: `${scoreFont}px`,
            fontWeight: '800',
            color: colorCategoria,
            lineHeight: 1,
            margin: 0,
          }}
        >
          {capped}
        </p>
        <p
          style={{
            fontSize: '11px',
            color: '#aaa',
            margin: '2px 0 0',
          }}
        >
          sobre 20
        </p>
        <p
          style={{
            fontSize: '11px',
            fontWeight: '800',
            color: colorCategoria,
            margin: '6px 0 0',
            letterSpacing: '0.5px',
          }}
        >
          {nivelLabel}
        </p>
      </div>
    </div>
  )
}

export default function TestResult({
  puntajeTotal,
  categoria,
  onWhatsApp,
  data,
  telefono: _telefono,
  sexo: _sexo,
  onReset: _onReset,
}) {
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      setIsMobile(w < 768)
      setIsTablet(w >= 768 && w < 1024)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const isDesktop = !isMobile && !isTablet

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
  const colorCategoria = colorCategoriaFromScore(pts)
  const primarioBar = data?.colorPrimario ?? categoria.color ?? '#0F7B5E'
  const arcFinalDash = (pts / 20) * 400

  const tituloCorto = categoria.tituloCorto ?? categoria.etiqueta
  const nivelLabel = categoria.nivel ?? categoria.etiqueta
  const textoPrincipal = categoria.textoPrincipal ?? categoria.descripcion
  const recomendacion =
    categoria.recomendacion ?? categoria.avisoLimitaciones ?? ''

  const iconoEstilo = pts >= 14 ? '⚠️' : pts >= 7 ? '⚠️' : '✅'

  let dialSize = 240
  let dialCx = 120
  let dialRNum = 100
  let dialRArc = 88
  let dialStroke = 6
  let dialFontNum = 13
  let dialScoreFont = 32
  let circuloSize = 220
  let circuloBorder = 8
  let circuloIcon = 36
  let circuloLabelSmall = 11
  let circuloTitulo = 13
  let textoPrincipalSize = 18
  let textoPrincipalMax = 320
  let recomendacionSize = 13
  let recomendacionMax = 300
  let waPadding = '16px 32px'
  let waFont = '15px'
  let waWidth = 'auto'
  let waMaxW = 'none'
  let waJustify = 'flex-start'
  let mainRowGap = '48px'
  let mainRowMaxW = '900px'
  let mainRowPad = '0 40px 48px'
  let rightColMaxW = '420px'
  let textoAlign = 'left'
  let dialMarginTop = 24

  if (isMobile) {
    dialSize = 200
    dialCx = 100
    dialRNum = 84
    dialRArc = 72
    dialStroke = 5
    dialFontNum = 11
    dialScoreFont = 28
    circuloSize = 180
    circuloBorder = 6
    circuloIcon = 28
    circuloLabelSmall = 12
    circuloTitulo = 12
    textoPrincipalSize = 16
    textoPrincipalMax = 280
    recomendacionSize = 13
    recomendacionMax = 280
    waPadding = '15px 24px'
    waFont = '14px'
    waWidth = '100%'
    waMaxW = '300px'
    waJustify = 'center'
    mainRowGap = '0'
    mainRowMaxW = '100%'
    mainRowPad = '16px 20px 32px'
    rightColMaxW = '100%'
    textoAlign = 'center'
    dialMarginTop = 16
  } else if (isTablet) {
    dialSize = 220
    dialCx = 110
    dialRNum = 92
    dialRArc = 81
    dialStroke = 5.5
    dialFontNum = 12
    dialScoreFont = 30
    circuloSize = 200
    circuloBorder = 7
    circuloIcon = 32
    circuloLabelSmall = 11
    circuloTitulo = 12
    textoPrincipalSize = 17
    textoPrincipalMax = 400
    recomendacionSize = 14
    recomendacionMax = 400
    waPadding = '16px 40px'
    waFont = '15px'
    waWidth = 'fit-content'
    waMaxW = 'none'
    waJustify = 'center'
    mainRowGap = '0'
    mainRowMaxW = '100%'
    mainRowPad = '24px 28px 40px'
    rightColMaxW = '100%'
    textoAlign = 'center'
    dialMarginTop = 20
  } else {
    textoPrincipalSize = 22
    textoPrincipalMax = 380
    recomendacionSize = 14
    recomendacionMax = 360
    mainRowGap = '56px'
    mainRowMaxW = '860px'
    mainRowPad = '32px 40px'
    rightColMaxW = '380px'
  }

  const colCirculosAnim =
    isDesktop
      ? 'entrarIzquierda 0.7s ease 0.3s both'
      : 'entrarAbajo 0.55s ease 0.25s both'

  const colTextoAnim =
    isDesktop
      ? 'entrarDerecha 0.7s ease 0.5s both'
      : 'entrarAbajo 0.55s ease 0.35s both'

  const circuloAnim =
    'entrarEscala 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.2s both'

  return (
    <div
      style={{
        margin: '-22px -20px -26px -20px',
        width: 'calc(100% + 40px)',
        boxSizing: 'border-box',
        minHeight: '100vh',
        backgroundColor: '#DCDCDC',
        backgroundImage:
          'radial-gradient(circle, #AAAAAA 1.5px, transparent 1.5px)',
        backgroundSize: '22px 22px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
      }}
    >
      {RESULT_STYLES}

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '14px 20px',
          fontSize: '11px',
          fontWeight: '800',
          letterSpacing: '2px',
          color: '#555',
          textTransform: 'uppercase',
          animation: 'entrarArriba 0.5s ease forwards',
        }}
      >
        Resultado del test
      </div>

      <div
        style={{
          padding: '0 12px 24px',
          animation: 'entrarArriba 0.5s ease 0.1s both',
        }}
      >
        <TestProgress
          pasoActual={PASO_RESULTADO_INDEX}
          totalPasos={TOTAL_FLUJO_MACRO}
          colorPrimario={primarioBar}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: isDesktop ? 'row' : 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: mainRowGap,
          maxWidth: mainRowMaxW,
          margin: '0 auto',
          padding: mainRowPad,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            flex: isDesktop ? '0 0 auto' : 'none',
            gap: isDesktop ? '16px' : '0',
            animation: colCirculosAnim,
          }}
        >
          <div
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)'
              e.currentTarget.style.transition = 'transform 0.3s ease'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
            }}
            style={{
              width: `${circuloSize}px`,
              height: `${circuloSize}px`,
              borderRadius: '50%',
              border: `${circuloBorder}px solid transparent`,
              backgroundImage: `linear-gradient(white, white), linear-gradient(135deg, #F9A825, ${colorCategoria})`,
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: isMobile ? '16px' : '24px',
              margin: isMobile ? '16px auto 0' : '24px auto 0',
              boxSizing: 'border-box',
              animation: circuloAnim,
            }}
          >
            <span
              style={{ fontSize: `${circuloIcon}px`, marginBottom: '8px' }}
              aria-hidden
            >
              {iconoEstilo}
            </span>
            <p
              style={{
                fontSize: `${circuloLabelSmall}px`,
                color: '#999',
                letterSpacing: '0.5px',
                margin: '0 0 4px',
                textTransform: 'uppercase',
                fontWeight: '700',
              }}
            >
              Resultado estilo de vida
            </p>
            <p
              style={{
                fontSize: `${circuloTitulo}px`,
                fontWeight: '800',
                color: '#333',
                lineHeight: '1.3',
                margin: 0,
              }}
            >
              {tituloCorto}
            </p>
            {data?.titulo ? (
              <p
                style={{
                  fontSize: '10px',
                  color: '#aaa',
                  margin: '4px 0 0',
                  lineHeight: '1.4',
                }}
              >
                {data.titulo}
              </p>
            ) : null}
          </div>

          <DialNumerico
            puntajeTotal={pts}
            colorCategoria={colorCategoria}
            nivelLabel={nivelLabel}
            size={dialSize}
            cx={dialCx}
            rNum={dialRNum}
            rArc={dialRArc}
            strokeW={dialStroke}
            fontNum={dialFontNum}
            scoreFont={dialScoreFont}
            arcFinalDash={arcFinalDash}
            marginTopDial={dialMarginTop}
          />
        </div>

        <div
          style={{
            flex: isDesktop ? 1 : 'none',
            textAlign: textoAlign,
            width: '100%',
            maxWidth: rightColMaxW,
            animation: colTextoAnim,
            display: 'flex',
            flexDirection: 'column',
            alignItems:
              textoAlign === 'center' ? 'center' : 'flex-start',
          }}
        >
          <p
            style={{
              fontSize: `${textoPrincipalSize}px`,
              fontWeight: '700',
              color: '#1a1a1a',
              textAlign: textoAlign,
              maxWidth: `${textoPrincipalMax}px`,
              margin:
                textoAlign === 'center' ? '16px auto 8px' : '0 0 8px',
              lineHeight: '1.4',
              animation: 'entrarAbajo 0.6s ease 0.9s both',
            }}
          >
            {textoPrincipal}
          </p>

          <p
            style={{
              fontSize: `${recomendacionSize}px`,
              color: '#666',
              textAlign: textoAlign,
              maxWidth: `${recomendacionMax}px`,
              margin:
                textoAlign === 'center' ? '0 auto 28px' : '0 0 28px',
              lineHeight: '1.6',
              animation: 'entrarAbajo 0.6s ease 0.95s both',
            }}
          >
            {recomendacion}
          </p>

          <button
            type="button"
            onClick={onWhatsApp}
            style={{
              background: '#25D366',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              padding: waPadding,
              fontSize: waFont,
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: waJustify,
              gap: '10px',
              margin: textoAlign === 'center' ? '0 auto' : '0',
              width: waWidth,
              maxWidth: waMaxW,
              boxShadow: '0 6px 20px rgba(37,211,102,0.35)',
              transition: 'all 0.2s ease',
              animation:
                'entrarAbajo 0.6s ease 1.1s both, pulsarBotonWa 2.5s ease 2s infinite',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.filter = 'brightness(0.9)'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.filter = 'brightness(1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <WaIcon20 />
            Hablar con el Dr. Bello
          </button>

          <p
            style={{
              fontSize: '10px',
              color: '#aaa',
              textAlign: textoAlign,
              padding:
                textoAlign === 'center' ? '20px 24px' : '20px 0 0',
              lineHeight: '1.5',
              maxWidth: '340px',
              margin: textoAlign === 'center' ? '0 auto' : '0',
              animation: 'entrarAbajo 0.5s ease 1.3s both',
            }}
          >
            Resultado educativo. No constituye diagnóstico. Ante síntomas
            persistentes acude a urgencias o a tu médico tratante.
          </p>
        </div>
      </div>
    </div>
  )
}
