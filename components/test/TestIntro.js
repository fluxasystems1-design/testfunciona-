'use client'

export default function TestIntro({ data, onContinuar, onRegresar }) {
  const primario = data.colorPrimario || '#333'
  const secundario = data.colorSecundario || data.colorPrimario || '#333'
  const gradientId = `gotaGrad-${data.id || 'test'}`
  const introLogoSrc =
    typeof data.coverLogo === 'string' && data.coverLogo.trim() !== ''
      ? data.coverLogo.trim()
      : null
  const introLogoAlt =
    typeof data.coverLogoAlt === 'string' && data.coverLogoAlt.trim() !== ''
      ? data.coverLogoAlt.trim()
      : 'Logo'

  return (
    <div
      style={{
        ['--intro-primary']: primario,
        minHeight: '100vh',
        backgroundColor: '#eceff3',
        backgroundImage: `
          radial-gradient(
            ellipse 125% 85% at 50% -28%,
            color-mix(in srgb, var(--intro-primary) 14%, transparent) 0%,
            transparent 54%
          ),
          radial-gradient(
            ellipse 60% 40% at 100% 100%,
            color-mix(in srgb, var(--intro-primary) 7%, transparent) 0%,
            transparent 46%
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
      }}
    >
      {/* TOPNAV */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 16px 0',
        }}
      >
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
        <span
          style={{
            fontSize: '11px',
            fontWeight: '800',
            letterSpacing: '2px',
            color: '#555',
            textTransform: 'uppercase',
          }}
        >
          Biodatos
        </span>
      </div>

      {/* PROGRESS BAR — paso 2 de 5 */}
      <div
        style={{
          width: '100%',
          padding: '6px 0 0',
          position: 'relative',
          height: '14px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '6px',
            left: 0,
            right: 0,
            height: '2px',
            background: '#ccc',
          }}
        >
          <div
            style={{
              height: '100%',
              width: '25%',
              background: primario,
              transition: 'width 0.4s ease',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                width: i <= 1 ? '14px' : '10px',
                height: i <= 1 ? '14px' : '10px',
                borderRadius: '50%',
                background: i <= 1 ? primario : '#ccc',
                marginTop: i <= 1 ? '0' : '2px',
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>
      </div>

      {/* CONTENIDO CENTRAL */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px 20px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '480px',
            margin: '0 auto',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Marca: logo del test o gota + Dr. Bello */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginBottom: introLogoSrc ? '10px' : '16px',
            }}
          >
            {introLogoSrc ? (
              <img
                src={introLogoSrc}
                alt={introLogoAlt}
                style={{
                  display: 'block',
                  maxHeight: 'min(360px, 52vh)',
                  width: 'auto',
                  maxWidth: 'min(960px, 94vw)',
                  height: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))',
                }}
              />
            ) : (
              <>
                <svg
                  width="52"
                  height="68"
                  viewBox="0 0 100 130"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    marginBottom: '6px',
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
                  }}
                  aria-hidden
                >
                  <defs>
                    <radialGradient id={gradientId} cx="38%" cy="30%" r="65%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
                      <stop offset="40%" stopColor={primario} />
                      <stop offset="100%" stopColor={secundario} />
                    </radialGradient>
                  </defs>
                  <path
                    d="M50 5 C50 5, 8 55, 8 82
             C8 108, 27 125, 50 125
             C73 125, 92 108, 92 82
             C92 55, 50 5, 50 5 Z"
                    fill={`url(#${gradientId})`}
                  />
                  <ellipse
                    cx="35"
                    cy="45"
                    rx="10"
                    ry="18"
                    fill="rgba(255,255,255,0.3)"
                    transform="rotate(-20, 35, 45)"
                  />
                  <ellipse
                    cx="32"
                    cy="38"
                    rx="5"
                    ry="9"
                    fill="rgba(255,255,255,0.5)"
                    transform="rotate(-20, 32, 38)"
                  />
                </svg>

                <p
                  style={{
                    fontSize: '26px',
                    letterSpacing: '-0.5px',
                    lineHeight: '1',
                    margin: 0,
                  }}
                >
                  <span
                    style={{
                      fontWeight: '400',
                      color: '#1a1a1a',
                      fontStyle: 'normal',
                    }}
                  >
                    Dr.{' '}
                  </span>
                  <span
                    style={{
                      fontWeight: '800',
                      color: primario,
                      fontStyle: 'normal',
                    }}
                  >
                    Bello
                  </span>
                </p>
              </>
            )}
          </div>

          {/* PREGUNTA */}
          <h2
            style={{
              fontSize: '24px',
              fontWeight: '800',
              color: '#1a1a1a',
              lineHeight: '1.22',
              maxWidth: '320px',
              marginBottom: '16px',
              textAlign: 'center',
              marginTop: 0,
            }}
          >
            Selecciona tu sexo asignado al nacer
          </h2>

          {/* BOTONES SEXO */}
          {['Masculino', 'Femenino'].map((opcion) => (
            <button
              key={opcion}
              type="button"
              onClick={() => onContinuar(opcion)}
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '16px 18px',
                background: primario,
                border: 'none',
                borderRadius: '10px',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '800',
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                marginBottom: '8px',
                transition: 'filter 0.15s, transform 0.1s',
                textAlign: 'center',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.filter = 'brightness(0.88)')
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.filter = 'brightness(1)')
              }
              onMouseDown={(e) =>
                (e.currentTarget.style.transform = 'scale(0.98)')
              }
              onMouseUp={(e) =>
                (e.currentTarget.style.transform = 'scale(1)')
              }
            >
              {opcion}
            </button>
          ))}
        </div>
      </div>

      {/* LEGAL + LINKS */}
      <div
        style={{
          padding: '12px 20px 14px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '10px',
            color: '#888',
            lineHeight: '1.6',
            maxWidth: '340px',
            margin: '0 auto 8px',
          }}
        >
          *Este test es orientativo. Si tienes alguna pregunta o deseas obtener
          un diagnóstico preciso, consulta al Dr. Bello. Esto no es una
          herramienta de autodiagnóstico y no proporcionará un diagnóstico
          definitivo.
        </p>
        <p
          style={{
            fontSize: '10px',
            color: '#aaa',
            letterSpacing: '0.5px',
            margin: 0,
          }}
        >
          PRIVACIDAD | TÉRMINOS Y CONDICIONES
        </p>
      </div>
    </div>
  )
}
