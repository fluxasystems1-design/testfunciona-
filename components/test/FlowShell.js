'use client'

import TestProgress from '@/components/test/TestProgress'

export default function FlowShell({
  faseTitulo,
  pasoActual,
  totalPasos,
  colorPrimario,
  onBack = () => {},
  backVisible,
  preguntaIndex = 0,
  totalPreguntas = 10,
  /** Si se envía (p. ej. pantalla resultado), ocupa el alto completo sin textura puntos */
  plainBackground,
  children,
}) {
  const outerClass = plainBackground ? 'flow-plain' : 'dot-bg'

  return (
    <div
      className={outerClass}
      style={plainBackground ? { background: plainBackground } : undefined}
    >
      <TestProgress
        pasoActual={pasoActual}
        totalPasos={totalPasos}
        colorPrimario={colorPrimario}
        preguntaIndex={preguntaIndex}
        totalPreguntas={totalPreguntas}
        labelDerecha={faseTitulo}
        onRegresar={onBack}
        showRegresar={!!backVisible}
      />
      <div className="test-screen-inner">{children}</div>
    </div>
  )
}
