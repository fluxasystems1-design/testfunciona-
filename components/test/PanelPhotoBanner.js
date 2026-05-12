'use client'

import Image from 'next/image'

/** Franja opcional sobre intro / quiz para reforzar el tema visual del test */
export default function PanelPhotoBanner({ src, alt = '' }) {
  if (!src) return null
  return (
    <div className="panel-photo-banner">
      <div className="panel-photo-banner__motion">
      <Image
        src={src}
        alt={alt || ''}
        fill
        sizes="(max-width: 640px) 100vw, 560px"
        className="panel-photo-banner__img"
      />
      </div>
      <div className="panel-photo-banner__shade" aria-hidden />
    </div>
  )
}
