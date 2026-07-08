'use client'

import { resolveShopifyProductUrl } from '@/lib/shopify'

export default function TestProductRecommendation({
  suplemento,
  recomendacionDoctor,
  colorPrimario = '#0F7B5E',
  isMobile = true,
}) {
  if (!suplemento?.nombre || !recomendacionDoctor) return null

  const productUrl = resolveShopifyProductUrl(suplemento)
  const ctaLabel = suplemento.ctaLabel || 'Ver producto en FuncionA+'
  const cardPad = isMobile ? 20 : 24

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '16px',
        padding: `${cardPad}px`,
        marginBottom: 14,
        boxShadow: '0 2px 14px rgba(0,0,0,0.06)',
        border: `2px solid ${colorPrimario}30`,
        animation: 'entrarAbajo 0.55s ease 0.48s both',
      }}
    >
      <p
        style={{
          fontSize: '10px',
          fontWeight: '800',
          color: '#9CA3AF',
          letterSpacing: '1.6px',
          textTransform: 'uppercase',
          margin: '0 0 12px',
        }}
      >
        Mi recomendación
      </p>

      <p
        style={{
          fontSize: isMobile ? 14 : 15,
          color: '#374151',
          lineHeight: 1.65,
          margin: '0 0 16px',
        }}
      >
        {recomendacionDoctor}
      </p>

      <p
        style={{
          fontSize: isMobile ? 17 : 18,
          fontWeight: '800',
          color: colorPrimario,
          margin: '0 0 6px',
          lineHeight: 1.25,
        }}
      >
        {suplemento.nombre}
      </p>

      {suplemento.descripcion ? (
        <p
          style={{
            fontSize: isMobile ? 13 : 14,
            color: '#6b7280',
            lineHeight: 1.55,
            margin: '0 0 14px',
          }}
        >
          {suplemento.descripcion}
        </p>
      ) : null}

      {suplemento.imagen ? (
        <a
          href={productUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver ${suplemento.nombre} en FuncionA+`}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '0 auto 16px',
            padding: isMobile ? '10px 12px' : '12px 14px',
            maxWidth: isMobile ? 220 : 240,
            background: `color-mix(in srgb, ${colorPrimario} 6%, #f9fafb)`,
            borderRadius: '12px',
            border: `1px solid ${colorPrimario}22`,
            textDecoration: 'none',
          }}
        >
          <img
            src={suplemento.imagen}
            alt={suplemento.nombre}
            style={{
              display: 'block',
              width: '100%',
              maxWidth: isMobile ? 168 : 188,
              maxHeight: isMobile ? 148 : 168,
              height: 'auto',
              objectFit: 'contain',
            }}
          />
        </a>
      ) : null}

      <a
        href={productUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ctaLabel}: ${suplemento.nombre}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          width: '100%',
          boxSizing: 'border-box',
          background: colorPrimario,
          color: '#fff',
          border: 'none',
          borderRadius: '12px',
          padding: isMobile ? '16px 20px' : '17px 24px',
          fontSize: isMobile ? 14 : 15,
          fontWeight: '800',
          textDecoration: 'none',
          letterSpacing: '0.2px',
          position: 'relative',
          zIndex: 2,
          cursor: 'pointer',
          animation: 'pulsarCTA 2.5s ease 1.2s infinite',
          transition: 'filter 0.2s ease, transform 0.2s ease',
          WebkitTapHighlightColor: 'transparent',
        }}
        onClick={(e) => {
          if (!/^https?:\/\//i.test(productUrl)) {
            e.preventDefault()
            window.open(
              resolveShopifyProductUrl(suplemento),
              '_blank',
              'noopener,noreferrer'
            )
          }
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.filter = 'brightness(0.92)'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.filter = 'brightness(1)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
      >
        {ctaLabel}
        <span aria-hidden style={{ fontSize: '16px', lineHeight: 1 }}>
          ↗
        </span>
      </a>

      {suplemento.nota ? (
        <p
          style={{
            fontSize: '12px',
            color: '#9CA3AF',
            fontStyle: 'italic',
            margin: '12px 0 0',
            lineHeight: 1.5,
          }}
        >
          ⚕️ {suplemento.nota}
        </p>
      ) : null}
    </div>
  )
}
