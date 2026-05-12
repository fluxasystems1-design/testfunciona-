'use client'

export default function TestProgress({
  pasoActual = 0,
  totalPasos = 5,
  colorPrimario = '#0F7B5E',
  preguntaIndex = 0,
  totalPreguntas = 10,
  labelDerecha = '',
  onRegresar = () => {},
  showRegresar = false,
}) {
  const esQuiz = pasoActual === 2

  const denomPasos = Math.max(totalPasos - 1, 1)
  const anchoBarraMacro = (pasoActual / denomPasos) * 100

  const denomQuiz = Math.max(totalPreguntas - 1, 1)
  const anchoBarraQuiz =
    preguntaIndex === 0 ? 0 : (preguntaIndex / denomQuiz) * 100

  return (
    <>
      <style>{`
        @keyframes pulsarPunto {
          0%,100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 ${colorPrimario}66;
          }
          50% {
            transform: scale(1.15);
            box-shadow: 0 0 0 4px ${colorPrimario}22;
          }
        }
        @keyframes llenarPunto {
          from { transform: scale(0.5); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {/* TOPNAV */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 20px 8px',
        }}
      >
        {showRegresar ? (
          <button
            type="button"
            onClick={onRegresar}
            style={{
              background: '#fff',
              border: 'none',
              borderRadius: '20px',
              padding: '7px 16px',
              fontSize: '11px',
              fontWeight: '800',
              letterSpacing: '1px',
              cursor: 'pointer',
              color: '#333',
              textTransform: 'uppercase',
            }}
          >
            ← Regresar
          </button>
        ) : (
          <div />
        )}
        <span
          style={{
            fontSize: '11px',
            fontWeight: '800',
            letterSpacing: '2px',
            color: '#555',
            textTransform: 'uppercase',
          }}
        >
          {labelDerecha}
        </span>
      </div>

      {/* BARRA DE PROGRESO */}
      {esQuiz ? (
        <div
          style={{
            width: '100%',
            padding: '4px 20px 10px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '20px',
              right: '20px',
              height: '2px',
              background: '#ddd',
              transform: 'translateY(-50%)',
              borderRadius: '1px',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${anchoBarraQuiz}%`,
                background: colorPrimario,
                borderRadius: '1px',
                transition: 'width 0.4s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {Array.from({ length: totalPreguntas }, (_, i) => {
              const completado = i < preguntaIndex
              const actual = i === preguntaIndex
              const futuro = i > preguntaIndex

              return (
                <div
                  key={i}
                  style={{
                    width: actual ? '16px' : completado ? '13px' : '10px',
                    height: actual ? '16px' : completado ? '13px' : '10px',
                    borderRadius: '50%',
                    background: futuro ? '#ccc' : colorPrimario,
                    transition: 'all 0.3s ease',
                    animation: actual
                      ? 'pulsarPunto 1.5s ease-in-out infinite'
                      : completado
                        ? 'llenarPunto 0.3s ease forwards'
                        : 'none',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {completado && (
                    <svg
                      width="7"
                      height="7"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div
          style={{
            width: '100%',
            padding: '4px 20px 10px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '20px',
              right: '20px',
              height: '2px',
              background: '#ddd',
              transform: 'translateY(-50%)',
              borderRadius: '1px',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${anchoBarraMacro}%`,
                background: colorPrimario,
                borderRadius: '1px',
                transition: 'width 0.4s ease',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {Array.from({ length: totalPasos }, (_, i) => {
              const completado = i < pasoActual
              const actual = i === pasoActual
              const futuro = i > pasoActual

              return (
                <div
                  key={i}
                  style={{
                    width: actual ? '16px' : completado ? '14px' : '10px',
                    height: actual ? '16px' : completado ? '14px' : '10px',
                    borderRadius: '50%',
                    background: futuro ? '#ccc' : colorPrimario,
                    transition: 'all 0.3s ease',
                    animation: actual
                      ? 'pulsarPunto 1.5s ease-in-out infinite'
                      : 'none',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {completado && (
                    <svg
                      width="8"
                      height="8"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
