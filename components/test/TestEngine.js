'use client'

import { useMemo, useState } from 'react'
import TestCover from './TestCover'
import TestIntro from './TestIntro'
import TestQuestion from './TestQuestion'
import TestLead from './TestLead'
import TestResult from './TestResult'
import FlowShell from './FlowShell'
import MemoryGame from './MemoryGame'
import PainMap from './PainMap'

const TOTAL_FLUJO = 5

function pasoToIndiceFlujo(paso) {
  switch (paso) {
    case 'juego':
      return 1
    case 'mapa':
      return 1
    case 'intro':
      return 1
    case 'quiz':
      return 2
    case 'lead':
      return 3
    case 'resultado':
      return 4
    default:
      return 0
  }
}

function calcularResultado(puntaje, data) {
  const hit = data.categorias.find(
    (c) => puntaje >= c.min && puntaje <= c.max
  )
  return hit || data.categorias[data.categorias.length - 1]
}

export default function TestEngine({ data }) {
  const [paso, setPaso] = useState('cover')
  const [sexo, setSexo] = useState(null)
  const [respuestas, setRespuestas] = useState([])
  const [preguntaIndex, setPreguntaIndex] = useState(0)
  const [correo, setCorreo] = useState('')
  const [puntajeTotal, setPuntajeTotal] = useState(0)
  const [resultadoCategoria, setResultadoCategoria] = useState(null)

  const totalPreguntas = data.preguntas.length

  const indiceMacro = pasoToIndiceFlujo(paso)

  const resumenResultado = useMemo(() => {
    if (!resultadoCategoria) return ''
    return `${puntajeTotal} puntos — ${resultadoCategoria.etiqueta}`
  }, [puntajeTotal, resultadoCategoria])

  const themeVars = useMemo(
    () => ({
      '--theme-primary': data.colorPrimario,
      '--theme-secondary': data.colorSecundario,
    }),
    [data.colorPrimario, data.colorSecundario]
  )

  function handleStart() {
    setPaso('intro')
  }

  function handleJuego(puntajeJuego) {
    setRespuestas([puntajeJuego])
    setPreguntaIndex(0)
    setPaso('quiz')
  }

  function handleMapa(puntajeMapa) {
    setRespuestas([puntajeMapa])
    setPreguntaIndex(0)
    setPaso('quiz')
  }

  function handleOpcion(puntaje) {
    const next = [...respuestas, puntaje]
    setRespuestas(next)
    if (preguntaIndex + 1 >= totalPreguntas) {
      const suma = next.reduce((a, b) => a + b, 0)
      setPuntajeTotal(suma)
      setResultadoCategoria(calcularResultado(suma, data))
      setPaso('lead')
      return
    }
    setPreguntaIndex(preguntaIndex + 1)
  }

  function handleLead(correoIngresado) {
    setCorreo(correoIngresado)
    if (!resultadoCategoria) {
      const suma = respuestas.reduce((a, b) => a + b, 0)
      setPuntajeTotal(suma)
      setResultadoCategoria(calcularResultado(suma, data))
    }
    setPaso('resultado')
  }

  function handleWa() {
    const body =
      typeof data.mensajeWa === 'function'
        ? data.mensajeWa(resultadoCategoria, puntajeTotal)
        : 'Hola Dr. Bello, me gustaría más información.'
    const url = `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(body)}`
    if (typeof window !== 'undefined') window.open(url, '_blank')
  }

  function goBack() {
    if (paso === 'intro') {
      setSexo(null)
      setPaso('cover')
      return
    }
    if (paso === 'quiz') {
      if (preguntaIndex === 0) {
        if (data.tieneJuego) {
          setPaso('juego')
          setRespuestas([])
        } else if (data.tieneMapa) {
          setPaso('mapa')
          setRespuestas([])
        } else {
          setPaso('intro')
          setRespuestas([])
        }
        return
      }
      setPreguntaIndex(preguntaIndex - 1)
      setRespuestas((prev) => prev.slice(0, -1))
      return
    }
    if (paso === 'lead') {
      setPaso('quiz')
      setPreguntaIndex(totalPreguntas - 1)
      setRespuestas((prev) => prev.slice(0, -1))
      return
    }
  }

  const themeClass = `theme-${data.id}`

  if (paso === 'cover') {
    return (
      <div className={themeClass} style={themeVars}>
        <TestCover data={data} onStart={handleStart} />
      </div>
    )
  }

  if (paso === 'intro') {
    return (
      <div className={themeClass} style={themeVars}>
        <TestIntro
          data={data}
          onContinuar={(sexoSeleccionado) => {
            setSexo(sexoSeleccionado)
            setRespuestas([])
            setPreguntaIndex(0)
            if (data.tieneJuego) {
              setPaso('juego')
            } else if (data.tieneMapa) {
              setPaso('mapa')
            } else {
              setPaso('quiz')
            }
          }}
          onRegresar={() => {
            setSexo(null)
            setPaso('cover')
          }}
        />
      </div>
    )
  }

  if (paso === 'juego') {
    return (
      <div className={themeClass} style={themeVars}>
        <FlowShell
          faseTitulo="Prueba cognitiva"
          pasoActual={indiceMacro}
          totalPasos={TOTAL_FLUJO}
          colorPrimario={data.colorPrimario}
          backVisible={false}
          totalPreguntas={totalPreguntas}
        >
          <>
            <MemoryGame
              colorPrimario={data.colorPrimario}
              onTerminar={handleJuego}
            />
            <div
              style={{
                textAlign: 'center',
                padding: '4px 16px 20px',
                maxWidth: '480px',
                margin: '0 auto',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <button
                type="button"
                onClick={() => handleJuego(4)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  padding: '8px 12px',
                }}
              >
                Saltar prueba de memoria (auditoría)
              </button>
            </div>
          </>
        </FlowShell>
      </div>
    )
  }

  if (paso === 'mapa') {
    return (
      <div className={themeClass} style={themeVars}>
        <FlowShell
          faseTitulo="Mapa de dolor"
          pasoActual={indiceMacro}
          totalPasos={TOTAL_FLUJO}
          colorPrimario={data.colorPrimario}
          backVisible={false}
          totalPreguntas={totalPreguntas}
        >
          <PainMap
            colorPrimario={data.colorPrimario}
            onTerminar={handleMapa}
          />
        </FlowShell>
      </div>
    )
  }

  if (paso === 'quiz') {
    const pregunta = data.preguntas[preguntaIndex]
    return (
      <div className={themeClass} style={themeVars}>
        <FlowShell
          faseTitulo="Cuestionario"
          pasoActual={indiceMacro}
          totalPasos={TOTAL_FLUJO}
          colorPrimario={data.colorPrimario}
          onBack={goBack}
          backVisible
          preguntaIndex={preguntaIndex}
          totalPreguntas={totalPreguntas}
        >
          <div className="quiz-panel">
            <div key={preguntaIndex} className="quiz-step-anim">
              <TestQuestion
                pregunta={pregunta}
                colorPrimario={data.colorPrimario}
                numeroActual={preguntaIndex + 1}
                totalPreguntas={totalPreguntas}
                duracionEtiqueta={data.duracionEtiqueta}
                onSelect={handleOpcion}
              />
            </div>
          </div>
        </FlowShell>
      </div>
    )
  }

  if (paso === 'lead') {
    return (
      <div className={themeClass} style={themeVars}>
        <FlowShell
          faseTitulo="Tu correo"
          pasoActual={indiceMacro}
          totalPasos={TOTAL_FLUJO}
          colorPrimario={data.colorPrimario}
          onBack={goBack}
          backVisible
          totalPreguntas={totalPreguntas}
        >
          <TestLead
            data={data}
            puntaje={puntajeTotal}
            categoria={resultadoCategoria}
            onSubmit={handleLead}
            onRegresar={goBack}
          />
        </FlowShell>
      </div>
    )
  }

  const fondoRes = data.colorResultadoFondo || '#eef1f8'

  return (
    <div className={themeClass} style={themeVars}>
      <FlowShell
        faseTitulo="Resultados"
        pasoActual={indiceMacro}
        totalPasos={TOTAL_FLUJO}
        colorPrimario={data.colorPrimario}
        backVisible={false}
        totalPreguntas={totalPreguntas}
        plainBackground={fondoRes}
      >
        <div className="quiz-panel result-wrap-panel">
          <TestResult
            puntajeTotal={puntajeTotal}
            categoria={resultadoCategoria}
            onWhatsApp={handleWa}
            data={data}
          />
        </div>
      </FlowShell>
    </div>
  )
}
