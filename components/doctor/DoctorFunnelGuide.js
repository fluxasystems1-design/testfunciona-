'use client'

import Image from 'next/image'
import Link from 'next/link'

const HUB = 'https://testfunciona.vercel.app'
const SHOP = 'https://funciona-2.myshopify.com'
const POPUP_IMG = '/images/ecommerce/popup-captura-correo.png'
const BRAND_PURPLE = '#8B6FD6'
const PANEL_BG = '#F3F4F6'
const TEXT = '#111827'
const TEXT_SEC = 'rgba(17, 24, 39, 0.62)'
const TEXT_MUTED = 'rgba(17, 24, 39, 0.42)'

const SYSTEMS = [
  {
    id: 'tests',
    numero: '01',
    titulo: 'Tests del doctor',
    subtitulo: 'Educar, segmentar y recomendar',
    url: HUB,
    urlLabel: 'testfunciona.vercel.app',
    color: '#6d56b8',
    objetivo:
      'La persona entiende su problema, confía en tu criterio y llega a la tienda con el producto correcto ya elegido.',
  },
  {
    id: 'tienda',
    numero: '02',
    titulo: 'Ecommerce (tienda Shopify)',
    subtitulo: 'Explorar, comparar y cerrar la venta',
    url: SHOP,
    urlLabel: 'funciona-2.myshopify.com',
    color: '#0F7B5E',
    objetivo:
      'Quien llega sin test explora los 3 productos, conoce al doctor y compra desde home o PDP con confianza.',
  },
  {
    id: 'landings',
    numero: '03',
    titulo: 'Landings de venta',
    subtitulo: 'Un producto, una página, una compra',
    url: `${SHOP}/pages/landing-creatina`,
    urlLabel: 'Landings en Shopify',
    color: '#C2410C',
    objetivo:
      'Tráfico de pauta o redes va directo a comprar un solo producto, sin distracciones ni menú de tienda.',
  },
]

const PRODUCTS = [
  {
    id: 'glicinato',
    nombre: 'Glicinato de Magnesio 400mg',
    dolor: 'Sueño, estrés, tensión muscular, fatiga, calambres, migraña',
    beneficios: 'Relajación muscular, mejor descanso, menos tensión nerviosa',
    pdp: `${SHOP}/products/glicinato-de-magnesio-400mg`,
    landing: `${SHOP}/pages/landing-glicinato`,
    accent: '#0F7B5E',
    tests: ['Test de magnesio', 'Test de migraña'],
  },
  {
    id: 'creatina',
    nombre: 'Creatina Monohidratada 500g',
    dolor: 'Bajo rendimiento, cansancio al esforzarse, falta de fuerza',
    beneficios: 'Más energía, fuerza muscular, rendimiento físico y mental',
    pdp: `${SHOP}/products/creatina-monohidratada-500g`,
    landing: `${SHOP}/pages/landing-creatina`,
    accent: '#C2410C',
    tests: ['Test de creatina'],
  },
  {
    id: 'omega',
    nombre: 'Omega 3 1000mg',
    dolor: 'Niebla mental, mala memoria, fatiga cerebral, inflamación',
    beneficios: 'Concentración, salud cerebral, apoyo cognitivo',
    pdp: `${SHOP}/products/omega-3-1000mg`,
    landing: `${SHOP}/pages/landing-omega`,
    accent: '#1A3A5C',
    tests: ['Test de fatiga cerebral', 'Test de Alzheimer'],
  },
]

const ECOMMERCE_GENERAL_PAGES = [
  {
    titulo: 'Homepage',
    url: SHOP,
    tipo: 'Entrada principal',
    paraQuien: 'Quien llega sin saber qué producto necesita o quiere conocer la marca.',
    objetivo: 'Presentar FuncionA+, al doctor y los 3 productos. Que elijan y entren a una PDP.',
    secciones: [
      'Hero con banners rotativos — promesa emocional en 3 segundos',
      'Barra de confianza (ticker) — INVIMA, garantía 30 días, envío Colombia, respaldo médico',
      'Bloque del Dr. Bello — autoridad neurólogo funcional',
      'Grid de los 3 productos — acceso directo a cada PDP',
      'Testimonios / historias — prueba social',
      'Supercombo — subir ticket promedio',
      'Newsletter + cupón FUNCION+ visible en header',
      'Popup de captura de correo (Shopify Forms)',
    ],
  },
  {
    titulo: 'Catálogo completo',
    url: `${SHOP}/collections/all`,
    tipo: 'Listado de productos',
    paraQuien: 'Quien hace clic en «Tienda» o «Ver todos» desde el menú.',
    objetivo: 'Ver los 3 suplementos en una sola vista y elegir cuál explorar.',
    secciones: [
      'Tarjeta de cada producto con imagen, nombre y precio',
      'Clic en producto → lleva a su PDP',
      'Misma barra de confianza y header con FUNCION+',
      'Sin distracciones: solo catálogo FuncionA+',
    ],
  },
  {
    titulo: 'Distribuidor oficial',
    url: `${SHOP}/pages/distribuidor-oficial`,
    tipo: 'Página institucional',
    paraQuien: 'Personas o negocios que buscan validar que FuncionA+ es legítimo y distribuido oficialmente.',
    objetivo: 'Reforzar confianza y credibilidad de marca antes o después de comprar.',
    secciones: [
      'Información de distribución oficial FuncionA+',
      'Respaldo de marca y legitimidad del producto',
      'Enlace desde footer o menú de la tienda',
      'Complementa la confianza que dan INVIMA y el bloque del doctor',
    ],
  },
]

const PDP_SECTIONS = [
  'Galería de imágenes del producto',
  'Nombre, precio y selector de variantes',
  'Botón «Añadir al carrito» + sticky en móvil al hacer scroll',
  'Bloque del Dr. Bello — respaldo médico del suplemento',
  'Timeline de beneficios — qué puede esperar con el uso',
  'FAQ — responde objeciones antes del checkout',
  'Reseñas de clientes',
  'Productos relacionados (cross-sell)',
  'Newsletter al pie — captura correo si no compró',
]

const LANDING_SECTIONS = [
  'Navbar simple — Beneficios, Comprar, Reseñas + CTA Comprar',
  'Hero con banners — impacto visual y promesa',
  'Hero con producto — nombre, beneficio principal, primer CTA',
  'Problema — «¿Te pasa esto?» conecta con el dolor',
  'Señales / síntomas — la persona se identifica',
  'Bloque del doctor — autoridad médica',
  'Timeline — expectativas realistas por semanas',
  'Oferta — precio, pagos y CTA fuerte',
  'Reseñas — confianza antes de comprar',
  'Combo / upsell — pack si no compran solo uno',
  'Sticky CTA móvil — botón comprar siempre visible',
  'Footer landing — cierre limpio sin menú de tienda',
]

const TEST_FLOW = [
  {
    n: '1',
    title: 'Llega con un dolor concreto',
    desc: 'Desde Instagram, WhatsApp, pauta o el hub de tests. Ya tiene un síntoma: calambres, migraña, fatiga mental…',
  },
  {
    n: '2',
    title: 'Elige el test que habla su idioma',
    desc: 'No es un quiz genérico. Cada evaluación está diseñada alrededor de un problema específico.',
  },
  {
    n: '3',
    title: 'Responde y deja su correo',
    desc: 'Antes del resultado captura el email. Queda registrado qué test hizo y con qué nivel de urgencia.',
  },
  {
    n: '4',
    title: 'Recibe su perfil en 3 niveles',
    desc: 'Bajo, moderado o alto. Orientativo, no diagnóstico — pero la persona siente que le leíste el caso.',
  },
  {
    n: '5',
    title: 'Tú recomiendas en primera persona',
    desc: 'Bloque «Mi recomendación» con texto distinto según su categoría. Autoridad médica, no influencer.',
  },
  {
    n: '6',
    title: 'CTA directo a la tienda',
    desc: 'Imagen del producto + botón «Ver producto en FuncionA+» → PDP en Shopify. La venta empieza ahí.',
  },
]

const TESTS = [
  {
    id: 'magnesio',
    dolor: 'Calambres, mal sueño, fatiga, tensión nerviosa',
    producto: 'Glicinato de Magnesio 400mg',
    shop: `${SHOP}/products/glicinato-de-magnesio-400mg`,
    href: '/magnesio',
    accent: '#0F7B5E',
    niveles: ['Perfil equilibrado', 'Señales a revisar', 'Patrón de alerta'],
  },
  {
    id: 'creatina',
    dolor: 'Bajo rendimiento muscular, cansancio al esforzarse',
    producto: 'Creatina Monohidratada 500g',
    shop: `${SHOP}/products/creatina-monohidratada-500g`,
    href: '/creatina',
    accent: '#C2410C',
    niveles: ['Equilibrado', 'Atención', 'Prioritario'],
  },
  {
    id: 'fatiga-cerebral',
    dolor: 'Niebla mental, agotamiento cognitivo',
    producto: 'Omega 3 1000mg',
    shop: `${SHOP}/products/omega-3-1000mg`,
    href: '/fatiga-cerebral',
    accent: '#1A3A5C',
    niveles: ['Función equilibrada', 'Fatiga moderada', 'Fatiga significativa'],
  },
  {
    id: 'alzheimer',
    dolor: 'Olvidos, niebla mental, riesgo cognitivo',
    producto: 'Omega 3 1000mg',
    shop: `${SHOP}/products/omega-3-1000mg`,
    href: '/alzheimer',
    accent: '#1A4A2E',
    niveles: ['Riesgo bajo', 'Factores presentes', 'Riesgo alto'],
    extra: 'Juego de memoria',
  },
  {
    id: 'migrana',
    dolor: 'Dolores de cabeza, migraña recurrente',
    producto: 'Glicinato de Magnesio 400mg',
    shop: `${SHOP}/products/glicinato-de-magnesio-400mg`,
    href: '/migrana',
    accent: '#6B1A2E',
    niveles: ['Perfil bajo', 'Perfil moderado', 'Migraña severa probable'],
    extra: 'Mapa 3D de dolor',
  },
]

const CONNECTION_PATHS = [
  {
    origen: 'Test del doctor',
    destino: 'PDP del producto recomendado',
    rol: 'Educó, segmentó y ya eligió el SKU correcto',
  },
  {
    origen: 'Anuncio en Meta / Instagram',
    destino: 'Landing del producto',
    rol: 'Un solo mensaje, un solo CTA, cero distracciones',
  },
  {
    origen: 'Clic en «Tienda» o «Ver todos»',
    destino: 'Catálogo /collections/all',
    rol: 'Ve los 3 productos juntos y elige cuál explorar en PDP',
  },
  {
    origen: 'Busca validar legitimidad de marca',
    destino: 'Distribuidor oficial',
    rol: 'Página de confianza — refuerza que FuncionA+ es legítimo',
  },
  {
    origen: 'Ya sabe qué quiere',
    destino: 'PDP directa',
    rol: 'Página de cierre: precio, beneficios, reseñas, comprar',
  },
  {
    origen: 'No compró hoy',
    destino: 'Popup / newsletter / email',
    rol: 'Captura correo para vender después con FUNCION+',
  },
]

const ECOMMERCE_STATUS = [
  { area: 'Página distribuidor oficial', estado: 'done', nota: 'Confianza de marca' },
  { area: '3 landings de venta', estado: 'done', nota: 'Creatina, glicinato, omega' },
  { area: 'Cupón FUNCION+ (10%)', estado: 'done', nota: 'Activo en checkout' },
  { area: 'Checkout español sin login', estado: 'done', nota: 'Menos fricción' },
  { area: 'Automatización de correos', estado: 'done', nota: 'Recuperación, bienvenida y captación' },
  { area: 'Popup captura correo', estado: 'done', nota: 'Activo en Shopify Forms' },
  { area: 'Newsletter al pie', estado: 'done', nota: 'Home y PDPs' },
  { area: 'Tests → tienda', estado: 'done', nota: 'CTA en resultado' },
  { area: 'Contraentrega Dropi', estado: 'pending', nota: 'Requiere stock por producto' },
]

const PANEL_CAPABILITIES = [
  {
    titulo: 'Captación de correos',
    desc: 'Popup en toda la tienda, formularios en páginas y bloque newsletter al pie. Todos alimentan la misma lista de clientes.',
    activo: true,
  },
  {
    titulo: 'Recuperación de carritos abandonados',
    desc: 'Si alguien deja su correo en checkout y no paga, Shopify envía recordatorios automáticos para cerrar la venta.',
    activo: true,
  },
  {
    titulo: 'Email de bienvenida',
    desc: 'Al suscribirse reciben un correo de agradecimiento y la promesa de descuentos exclusivos.',
    activo: true,
  },
  {
    titulo: 'Crear promociones y cupones',
    desc: 'Nuevos códigos de descuento (como FUNCION+) con % OFF, envío gratis o combos. Se aplican en checkout al instante.',
    activo: true,
  },
  {
    titulo: 'Campañas por correo a la lista',
    desc: 'Desde Marketing puedes avisar a todos los suscriptores de una promo nueva, lanzamiento o restock — sin salir del panel.',
    activo: true,
  },
  {
    titulo: 'Segmentar por etiquetas',
    desc: 'Etiquetar clientes (ej. popup-bienvenida, compradores de creatina) y enviar mensajes solo a ese grupo.',
    activo: true,
  },
  {
    titulo: 'Automatizaciones post-compra',
    desc: 'Correos de confirmación, seguimiento de pedido y flujos que se activan solos según lo que hizo el cliente.',
    activo: true,
  },
  {
    titulo: 'Analítica de ventas y conversión',
    desc: 'Ver qué productos venden más, de dónde viene el tráfico y cuántos abandonan el checkout.',
    activo: true,
  },
]

function SectionLabel({ children, light = false }) {
  return (
    <p
      style={{
        margin: '0 0 10px',
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: '1.6px',
        textTransform: 'uppercase',
        color: light ? 'rgba(255,255,255,0.85)' : BRAND_PURPLE,
      }}
    >
      {children}
    </p>
  )
}

function Card({ children, style }) {
  return (
    <section
      style={{
        background: '#fff',
        borderRadius: 20,
        padding: '28px 26px',
        marginBottom: 24,
        boxShadow: '0 4px 24px rgba(17,24,39,0.06)',
        border: '1px solid rgba(17,24,39,0.06)',
        ...style,
      }}
    >
      {children}
    </section>
  )
}

function SystemDivider({ numero, titulo, subtitulo, color }) {
  return (
    <div
      style={{
        margin: '48px 0 28px',
        padding: '28px 26px',
        borderRadius: 20,
        background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`,
        color: '#fff',
      }}
    >
      <p
        style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: '0.12em',
          opacity: 0.85,
        }}
      >
        SISTEMA {numero}
      </p>
      <h2 style={{ margin: '0 0 6px', fontSize: 'clamp(22px, 4vw, 28px)', fontWeight: 900 }}>
        {titulo}
      </h2>
      <p style={{ margin: 0, fontSize: 15, opacity: 0.92, fontWeight: 600 }}>{subtitulo}</p>
    </div>
  )
}

function ConversionBox({ children, color = BRAND_PURPLE }) {
  return (
    <div
      style={{
        marginTop: 20,
        padding: '16px 18px',
        borderRadius: 14,
        background: `${color}10`,
        border: `1.5px solid ${color}33`,
      }}
    >
      <p
        style={{
          margin: '0 0 6px',
          fontSize: 10,
          fontWeight: 800,
          letterSpacing: '0.1em',
          color,
          textTransform: 'uppercase',
        }}
      >
        Objetivo de conversión
      </p>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>{children}</p>
    </div>
  )
}

function StatusPill({ estado }) {
  const map = {
    done: { bg: '#DCFCE7', color: '#16A34A', label: 'Listo' },
    pending: { bg: '#FEF9C3', color: '#D97706', label: 'Pendiente' },
  }
  const s = map[estado] || map.pending
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 800,
        padding: '3px 8px',
        borderRadius: 99,
        background: s.bg,
        color: s.color,
        whiteSpace: 'nowrap',
      }}
    >
      {s.label}
    </span>
  )
}

function PopupScreenshot({ caption }) {
  return (
    <figure style={{ margin: '16px 0 0' }}>
      <div
        style={{
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid rgba(17,24,39,0.1)',
          boxShadow: '0 8px 32px rgba(17,24,39,0.1)',
          background: '#fff',
        }}
      >
        <Image
          src={POPUP_IMG}
          alt="Popup de captura de correo en la tienda FuncionA+"
          width={1200}
          height={675}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            maxHeight: 420,
            objectFit: 'cover',
            objectPosition: 'center top',
          }}
        />
      </div>
      {caption ? (
        <figcaption
          style={{
            marginTop: 8,
            fontSize: 11,
            color: TEXT_MUTED,
            lineHeight: 1.5,
            textAlign: 'center',
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function UrlLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-block',
        marginTop: 8,
        fontSize: 12,
        fontWeight: 700,
        color: BRAND_PURPLE,
        wordBreak: 'break-all',
        lineHeight: 1.4,
      }}
    >
      {label || href} ↗
    </a>
  )
}

function PageBlock({ titulo, url, tipo, paraQuien, objetivo, secciones, accent = '#0F7B5E', children }) {
  return (
    <article
      style={{
        padding: '22px 24px',
        borderRadius: 16,
        border: '1px solid rgba(17,24,39,0.08)',
        borderTop: `4px solid ${accent}`,
        marginBottom: 20,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 10px', marginBottom: 10 }}>
        <h4 style={{ margin: 0, fontSize: 17, fontWeight: 900 }}>{titulo}</h4>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 99,
            background: `${accent}15`,
            color: accent,
            alignSelf: 'center',
          }}
        >
          {tipo}
        </span>
      </div>
      <UrlLink href={url} />
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <p style={{ margin: '0 0 4px', fontSize: 10, fontWeight: 800, color: TEXT_MUTED, letterSpacing: '0.08em' }}>
            PARA QUIÉN
          </p>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>{paraQuien}</p>
        </div>
        <div>
          <p style={{ margin: '0 0 4px', fontSize: 10, fontWeight: 800, color: TEXT_MUTED, letterSpacing: '0.08em' }}>
            OBJETIVO DE CONVERSIÓN
          </p>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT }}>{objetivo}</p>
        </div>
        {secciones?.length ? (
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 10, fontWeight: 800, color: TEXT_MUTED, letterSpacing: '0.08em' }}>
              QUÉ TIENE ESTA PÁGINA
            </p>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.7, color: TEXT_SEC }}>
              {secciones.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {children}
      </div>
    </article>
  )
}

function ProductEcosystemBlock({ product }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div
        style={{
          padding: '16px 20px',
          borderRadius: 14,
          background: `${product.accent}12`,
          borderLeft: `5px solid ${product.accent}`,
          marginBottom: 20,
        }}
      >
        <h3 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 900, color: product.accent }}>
          {product.nombre}
        </h3>
        <p style={{ margin: '0 0 4px', fontSize: 14, color: TEXT_SEC }}>
          <strong>Dolor que resuelve:</strong> {product.dolor}
        </p>
        <p style={{ margin: '0 0 4px', fontSize: 14, color: TEXT_SEC }}>
          <strong>Beneficio principal:</strong> {product.beneficios}
        </p>
        <p style={{ margin: 0, fontSize: 13, color: TEXT_MUTED }}>
          Tests que mandan aquí: {product.tests.join(' · ')}
        </p>
      </div>

      <PageBlock
        titulo="Página de producto (PDP)"
        url={product.pdp}
        tipo="Cierre de venta en tienda"
        accent={product.accent}
        paraQuien="Quien ya sabe que quiere este producto — viene del test, del home, del catálogo o de la landing."
        objetivo="Convencer, quitar objeciones y cerrar la compra con precio claro, doctor, reseñas y botón de carrito."
        secciones={PDP_SECTIONS}
      />

      <PageBlock
        titulo="Landing de venta directa"
        url={product.landing}
        tipo="Página de pauta — sin menú de tienda"
        accent={product.accent}
        paraQuien="Tráfico de anuncios Meta/IG o historias con un dolor específico de este producto."
        objetivo="Un solo mensaje, un solo producto, un solo CTA: comprar. Máxima conversión de pauta."
        secciones={LANDING_SECTIONS}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <a
          href={product.pdp}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            background: product.accent,
            color: '#fff',
            fontSize: 12,
            fontWeight: 800,
            textDecoration: 'none',
          }}
        >
          Abrir PDP ↗
        </a>
        <a
          href={product.landing}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            border: `2px solid ${product.accent}`,
            color: product.accent,
            fontSize: 12,
            fontWeight: 800,
            textDecoration: 'none',
          }}
        >
          Abrir landing ↗
        </a>
      </div>
    </div>
  )
}

function AnchorNav() {
  const links = [
    { href: '#vision', label: 'Visión general' },
    { href: '#tests', label: 'Sistema 1 · Tests' },
    { href: '#tienda', label: 'Sistema 2 · Tienda' },
    { href: '#mapa-ecommerce', label: 'Mapa del ecommerce' },
    { href: '#landings', label: 'Landings' },
    { href: '#conexion', label: 'Cómo se conectan' },
    { href: '#cierre', label: 'Cierre de venta' },
    { href: '#estado', label: 'Estado' },
  ]
  return (
    <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '6px 12px',
            borderRadius: 99,
            background: '#fff',
            border: '1px solid rgba(17,24,39,0.1)',
            color: TEXT_SEC,
            textDecoration: 'none',
          }}
        >
          {l.label}
        </a>
      ))}
    </nav>
  )
}

export default function DoctorFunnelGuide() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: PANEL_BG,
        fontFamily: 'var(--font-montserrat), var(--font-poppins), system-ui, sans-serif',
        color: TEXT,
      }}
    >
      <header
        style={{
          padding: '20px max(20px, 4vw) 0',
          maxWidth: 920,
          margin: '0 auto',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            fontSize: 12,
            fontWeight: 700,
            color: TEXT_SEC,
            textDecoration: 'none',
            marginBottom: 24,
          }}
        >
          ← Volver al hub de tests
        </Link>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#fff',
            border: `1px solid ${BRAND_PURPLE}`,
            borderRadius: 99,
            padding: '6px 14px',
            marginBottom: 16,
          }}
        >
          <span aria-hidden>📋</span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              color: BRAND_PURPLE,
              letterSpacing: '1.4px',
              textTransform: 'uppercase',
            }}
          >
            Guía interna · Dr. Bello
          </span>
        </div>

        <h1
          style={{
            margin: '0 0 14px',
            fontSize: 'clamp(28px, 5vw, 40px)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
          }}
        >
          Tu ecosistema de{' '}
          <span style={{ color: BRAND_PURPLE }}>conversión FuncionA+</span>
        </h1>

        <p
          style={{
            margin: '0 0 12px',
            fontSize: 'clamp(15px, 2.5vw, 17px)',
            lineHeight: 1.65,
            color: TEXT_SEC,
            maxWidth: 720,
          }}
        >
          Tres sistemas distintos — tests, tienda y landings — que trabajan juntos con un solo
          fin: convertir visitas en compras del producto correcto.
        </p>

        <AnchorNav />
      </header>

      <main
        style={{
          maxWidth: 920,
          margin: '0 auto',
          padding: '0 max(20px, 4vw) 64px',
        }}
      >
        {/* VISIÓN GENERAL */}
        <Card id="vision">
          <SectionLabel>Visión general — tres sistemas, un objetivo</SectionLabel>
          <p style={{ margin: '0 0 24px', fontSize: 15, lineHeight: 1.65, color: TEXT_SEC }}>
            No es una sola página. Son <strong style={{ color: TEXT }}>tres herramientas</strong>{' '}
            que cumplen roles distintos en el camino hacia la compra. Cada una se explica por
            separado más abajo; al final verás cómo se conectan.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {SYSTEMS.map((sys) => (
              <div
                key={sys.id}
                style={{
                  padding: '20px 22px',
                  borderRadius: 16,
                  border: `2px solid ${sys.color}33`,
                  borderLeft: `5px solid ${sys.color}`,
                  background: '#fff',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    gap: '8px 12px',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 900,
                      color: sys.color,
                      letterSpacing: '0.08em',
                    }}
                  >
                    SISTEMA {sys.numero}
                  </span>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>{sys.titulo}</h3>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: 14, color: TEXT_SEC, lineHeight: 1.55 }}>
                  {sys.subtitulo}
                </p>
                <a
                  href={sys.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12, fontWeight: 700, color: sys.color }}
                >
                  {sys.urlLabel} ↗
                </a>
                <p
                  style={{
                    margin: '12px 0 0',
                    fontSize: 13,
                    lineHeight: 1.55,
                    color: TEXT,
                    fontWeight: 600,
                  }}
                >
                  → {sys.objetivo}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* ═══════════════════════════════════════════ */}
        {/* SISTEMA 1: TESTS */}
        {/* ═══════════════════════════════════════════ */}
        <div id="tests">
          <SystemDivider
            numero="01"
            titulo="Tests del doctor"
            subtitulo="Viven en Vercel — aparte de Shopify"
            color="#6d56b8"
          />

          <Card>
            <SectionLabel>Qué es este sistema</SectionLabel>
            <p style={{ margin: '0 0 16px', fontSize: 15, lineHeight: 1.7, color: TEXT_SEC }}>
              Los tests son evaluaciones interactivas en{' '}
              <a href={HUB} style={{ color: BRAND_PURPLE, fontWeight: 700 }}>
                testfunciona.vercel.app
              </a>
              . No venden directamente: <strong style={{ color: TEXT }}>educan</strong>,{' '}
              <strong style={{ color: TEXT }}>capturan el correo</strong> y{' '}
              <strong style={{ color: TEXT }}>recomiendan el producto</strong> que ataca el dolor
              que la persona ya identificó.
            </p>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: TEXT_SEC }}>
              Es el primer contacto ideal cuando alguien llega desde redes con un síntoma concreto
              («tengo migraña», «me falta energía»). El test le habla en su idioma y al final tú
              apareces como neurólogo que lee su caso.
            </p>
            <ConversionBox color="#6d56b8">
              Convertir curiosidad en confianza. La persona sale sabiendo qué producto necesita y
              por qué tú lo recomiendas — lista para comprar en la tienda.
            </ConversionBox>
          </Card>

          <Card>
            <SectionLabel>Cómo funciona, paso a paso</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {TEST_FLOW.map((step) => (
                <div
                  key={step.n}
                  style={{
                    display: 'flex',
                    gap: 16,
                    alignItems: 'flex-start',
                    paddingBottom: 20,
                    borderBottom:
                      step.n !== '6' ? '1px solid rgba(17,24,39,0.08)' : 'none',
                  }}
                >
                  <span
                    style={{
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: 99,
                      background: '#6d56b8',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      fontWeight: 900,
                    }}
                  >
                    {step.n}
                  </span>
                  <div>
                    <p style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 800 }}>{step.title}</p>
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Los 5 tests y a qué producto llevan</SectionLabel>
            <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>
              Cada test es un embudo completo. La persona no elige producto: el sistema ya sabe
              cuál recomendar según el dolor que captó.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {TESTS.map((t) => (
                <article
                  key={t.id}
                  style={{
                    borderRadius: 16,
                    border: `1.5px solid ${t.accent}44`,
                    borderLeft: `4px solid ${t.accent}`,
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                    <strong style={{ fontSize: 16, textTransform: 'capitalize' }}>
                      Test de {t.id.replace('-', ' ')}
                    </strong>
                    {t.extra ? (
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          padding: '3px 8px',
                          borderRadius: 99,
                          background: `${t.accent}18`,
                          color: t.accent,
                        }}
                      >
                        {t.extra}
                      </span>
                    ) : null}
                  </div>
                  <p style={{ margin: '0 0 6px', fontSize: 14, color: TEXT_SEC }}>
                    <strong>Dolor que capta:</strong> {t.dolor}
                  </p>
                  <p style={{ margin: '0 0 6px', fontSize: 14, color: TEXT_SEC }}>
                    <strong>Producto al cierre:</strong> {t.producto}
                  </p>
                  <p style={{ margin: '0 0 14px', fontSize: 13, color: TEXT_MUTED }}>
                    Niveles: {t.niveles.join(' · ')}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <Link
                      href={t.href}
                      style={{
                        padding: '10px 16px',
                        borderRadius: 10,
                        background: t.accent,
                        color: '#fff',
                        fontSize: 12,
                        fontWeight: 800,
                        textDecoration: 'none',
                      }}
                    >
                      Probar test →
                    </Link>
                    <a
                      href={t.shop}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '10px 16px',
                        borderRadius: 10,
                        border: `2px solid ${t.accent}`,
                        color: t.accent,
                        fontSize: 12,
                        fontWeight: 800,
                        textDecoration: 'none',
                      }}
                    >
                      Ver PDP en tienda ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Qué ve la persona al terminar el test</SectionLabel>
            <ol
              style={{
                margin: 0,
                paddingLeft: 22,
                fontSize: 14,
                lineHeight: 1.85,
                color: TEXT_SEC,
              }}
            >
              <li>Badge con su nivel (equilibrado, atención o alerta).</li>
              <li>Interpretación de sus respuestas y pasos sugeridos.</li>
              <li>
                Bloque <strong style={{ color: TEXT }}>«Mi recomendación»</strong>: tu texto en
                primera persona + foto del producto.
              </li>
              <li>
                Botón <strong style={{ color: TEXT }}>«Ver producto en FuncionA+»</strong> → abre
                la PDP en Shopify.
              </li>
              <li>
                Botón <strong style={{ color: TEXT }}>WhatsApp</strong> separado, solo para
                consulta contigo.
              </li>
              <li>Videos educativos tuyos en YouTube.</li>
            </ol>
          </Card>
        </div>

        {/* ═══════════════════════════════════════════ */}
        {/* SISTEMA 2: TIENDA */}
        {/* ═══════════════════════════════════════════ */}
        <div id="tienda">
          <SystemDivider
            numero="02"
            titulo="Ecommerce — Tienda Shopify"
            subtitulo="Donde se explora, se confía y se compra"
            color="#0F7B5E"
          />

          <Card>
            <SectionLabel>Qué es este sistema</SectionLabel>
            <p style={{ margin: '0 0 16px', fontSize: 15, lineHeight: 1.7, color: TEXT_SEC }}>
              El ecommerce en{' '}
              <a href={SHOP} style={{ color: '#0F7B5E', fontWeight: 700 }}>
                funciona-2.myshopify.com
              </a>{' '}
              no es una sola página: es un <strong style={{ color: TEXT }}>conjunto de URLs</strong>{' '}
              que trabajan juntas — home, catálogo, 3 PDPs, 3 landings y páginas de confianza. Todo
              vive en Shopify y termina en el mismo checkout con cupón FUNCION+.
            </p>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: TEXT_SEC }}>
              Abajo está el desglose completo: cada URL, para quién es, qué tiene y cómo convierte.
            </p>
            <ConversionBox color="#0F7B5E">
              Convertir visitantes en compradores. Cada página cumple un rol distinto pero todas
              empujan hacia «Añadir al carrito».
            </ConversionBox>
          </Card>

          <Card id="mapa-ecommerce">
            <SectionLabel>Mapa completo del ecommerce — todas las URLs</SectionLabel>
            <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              Estas son las <strong style={{ color: TEXT }}>9 páginas activas</strong> de la tienda.
              Clic en cualquier enlace para verla en producción.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 10,
                marginBottom: 24,
              }}
            >
              {[
                { label: 'Home', url: SHOP, cat: 'General' },
                { label: 'Catálogo', url: `${SHOP}/collections/all`, cat: 'General' },
                { label: 'Distribuidor oficial', url: `${SHOP}/pages/distribuidor-oficial`, cat: 'Confianza' },
                { label: 'PDP Glicinato', url: `${SHOP}/products/glicinato-de-magnesio-400mg`, cat: 'Producto' },
                { label: 'PDP Creatina', url: `${SHOP}/products/creatina-monohidratada-500g`, cat: 'Producto' },
                { label: 'PDP Omega 3', url: `${SHOP}/products/omega-3-1000mg`, cat: 'Producto' },
                { label: 'Landing Glicinato', url: `${SHOP}/pages/landing-glicinato`, cat: 'Pauta' },
                { label: 'Landing Creatina', url: `${SHOP}/pages/landing-creatina`, cat: 'Pauta' },
                { label: 'Landing Omega', url: `${SHOP}/pages/landing-omega`, cat: 'Pauta' },
              ].map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: PANEL_BG,
                    textDecoration: 'none',
                    color: TEXT,
                    border: '1px solid rgba(17,24,39,0.06)',
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 800,
                      color: TEXT_MUTED,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {item.cat}
                  </span>
                  <p style={{ margin: '4px 0 2px', fontSize: 13, fontWeight: 800 }}>{item.label}</p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 10,
                      color: BRAND_PURPLE,
                      wordBreak: 'break-all',
                      lineHeight: 1.35,
                    }}
                  >
                    {item.url.replace('https://', '')} ↗
                  </p>
                </a>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Páginas generales de la tienda</SectionLabel>
            <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              Antes de entrar a un producto, la persona puede pasar por estas páginas. Cada una
              tiene un rol distinto en el embudo.
            </p>
            {ECOMMERCE_GENERAL_PAGES.map((page) => (
              <PageBlock
                key={page.url}
                titulo={page.titulo}
                url={page.url}
                tipo={page.tipo}
                paraQuien={page.paraQuien}
                objetivo={page.objetivo}
                secciones={page.secciones}
                accent="#0F7B5E"
              />
            ))}
          </Card>

          <Card>
            <SectionLabel>Elementos globales (en todas las páginas de tienda)</SectionLabel>
            <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              Esto aparece transversalmente en home, catálogo y PDPs — refuerza conversión en cada
              visita.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                {
                  t: 'Header con cupón FUNCION+',
                  d: 'Recuerda el 10% OFF en todo momento. Urgencia suave sin ser agresivo.',
                },
                {
                  t: 'Menú de navegación',
                  d: 'Acceso a tienda, productos y páginas institucionales.',
                },
                {
                  t: 'Popup de captura de correo',
                  d: 'Shopify Forms activo. «Obtén promociones exclusivas» → al enviar: usa FUNCION+.',
                },
                {
                  t: 'Carrito y checkout',
                  d: 'Español, sin login, cupón aplicable, pago Bold.',
                },
                {
                  t: 'Footer',
                  d: 'Enlaces legales, distribuidor oficial, newsletter.',
                },
              ].map((item) => (
                <div
                  key={item.t}
                  style={{ padding: '14px 16px', borderRadius: 12, background: PANEL_BG }}
                >
                  <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 800 }}>{item.t}</p>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: TEXT_SEC }}>{item.d}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Desglose por producto — PDP + Landing de cada uno</SectionLabel>
            <p style={{ margin: '0 0 24px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              Cada suplemento tiene <strong style={{ color: TEXT }}>dos páginas en Shopify</strong>:
              la <strong style={{ color: TEXT }}>PDP</strong> (dentro de la tienda normal) y la{' '}
              <strong style={{ color: TEXT }}>landing</strong> (página de venta directa para pauta).
              Mismo producto, distinto contexto de compra.
            </p>
            {PRODUCTS.map((p) => (
              <ProductEcosystemBlock key={p.id} product={p} />
            ))}
            <p style={{ margin: 0, fontSize: 13, color: TEXT_MUTED }}>
              Cupón universal en toda la tienda: <strong>FUNCION+</strong> = 10% OFF en checkout
            </p>
          </Card>
        </div>

        {/* LANDINGS — resumen estratégico */}
        <div id="landings">
          <SystemDivider
            numero="03"
            titulo="Landings — cuándo y por qué"
            subtitulo="El detalle de cada landing está en el desglose por producto arriba"
            color="#C2410C"
          />

          <Card>
            <SectionLabel>PDP vs Landing — la diferencia clave</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 24 }}>
              <div style={{ padding: '18px 20px', borderRadius: 14, background: PANEL_BG }}>
                <p style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 900, color: '#0F7B5E' }}>
                  PDP (página de producto)
                </p>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: TEXT_SEC }}>
                  Dentro de la tienda normal. Menú completo, otros productos visibles. Ideal cuando
                  ya están educados (test, home, catálogo).
                </p>
              </div>
              <div style={{ padding: '18px 20px', borderRadius: 14, background: PANEL_BG }}>
                <p style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 900, color: '#C2410C' }}>
                  Landing (venta directa)
                </p>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: TEXT_SEC }}>
                  Layout <code>theme.landing</code> sin menú de tienda. Un producto, un CTA.
                  Ideal para pauta en Meta/IG con mensaje de un solo dolor.
                </p>
              </div>
            </div>

            <SectionLabel>¿Cuándo mandar a cada página?</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                {
                  cuando: 'Pautas en Meta/IG con un producto específico',
                  usar: 'Landing',
                  url: 'landing-creatina · landing-glicinato · landing-omega',
                  por: 'Cero distracciones, mensaje único, máxima conversión de anuncio.',
                },
                {
                  cuando: 'La persona viene del test del doctor',
                  usar: 'PDP',
                  url: 'products/glicinato… · products/creatina… · products/omega…',
                  por: 'Ya está educada y recomendada — solo necesita cerrar la compra.',
                },
                {
                  cuando: 'Llega sin saber qué necesita',
                  usar: 'Home o catálogo',
                  url: 'funciona-2.myshopify.com · /collections/all',
                  por: 'Explora los 3 productos y elige según su dolor.',
                },
                {
                  cuando: 'Quiere validar que la marca es legítima',
                  usar: 'Distribuidor oficial',
                  url: '/pages/distribuidor-oficial',
                  por: 'Refuerza confianza antes o después de comprar.',
                },
              ].map((row) => (
                <div
                  key={row.cuando}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 12,
                    background: PANEL_BG,
                  }}
                >
                  <p style={{ margin: '0 0 4px', fontSize: 12, color: TEXT_MUTED }}>{row.cuando}</p>
                  <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 800 }}>
                    → <span style={{ color: '#C2410C' }}>{row.usar}</span>
                  </p>
                  <p style={{ margin: '0 0 4px', fontSize: 11, color: BRAND_PURPLE, fontFamily: 'ui-monospace, monospace' }}>
                    {row.url}
                  </p>
                  <p style={{ margin: 0, fontSize: 13, color: TEXT_SEC, lineHeight: 1.5 }}>{row.por}</p>
                </div>
              ))}
            </div>
            <ConversionBox color="#C2410C">
              Las 3 landings están desglosadas arriba junto a su PDP: glicinato, creatina y omega.
              Cada par comparte producto pero optimiza un tipo de tráfico distinto.
            </ConversionBox>
          </Card>
        </div>

        {/* ═══════════════════════════════════════════ */}
        {/* CONEXIÓN */}
        {/* ═══════════════════════════════════════════ */}
        <div id="conexion">
          <SystemDivider
            numero="—"
            titulo="Cómo se conectan los tres sistemas"
            subtitulo="Diferentes entradas, mismo destino: la compra"
            color={BRAND_PURPLE}
          />

          <Card>
            <SectionLabel>Todos los caminos llevan a comprar</SectionLabel>
            <p style={{ margin: '0 0 24px', fontSize: 15, lineHeight: 1.7, color: TEXT_SEC }}>
              Los tres sistemas no compiten: se complementan. El test educa, la landing convierte
              pauta, la tienda cierra todo lo demás. Al final siempre es el mismo checkout con
              cupón <strong style={{ color: TEXT }}>FUNCION+</strong>.
            </p>
            <pre
              style={{
                margin: '0 0 28px',
                padding: '20px 22px',
                borderRadius: 14,
                background: PANEL_BG,
                fontSize: 13,
                lineHeight: 1.75,
                color: TEXT_SEC,
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
{`        ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
        │   TESTS     │     │  LANDINGS   │     │   TIENDA    │
        │  (Vercel)   │     │  (Shopify)  │     │  (Shopify)  │
        └──────┬──────┘     └──────┬──────┘     └──────┬──────┘
               │                   │                   │
               │    educa +        │   convierte       │  explora +
               │    recomienda     │   pauta fría      │  cierra venta
               │                   │                   │
               └───────────────────┼───────────────────┘
                                   ▼
                          ┌─────────────────┐
                          │   PDP / CARRITO │
                          │  FUNCION+ 10%   │
                          └────────┬────────┘
                                   ▼
                          ┌─────────────────┐
                          │    CHECKOUT     │
                          │  (español, sin  │
                          │    login)       │
                          └────────┬────────┘
                                   ▼
                    ┌──────────────┴──────────────┐
                    ▼                             ▼
              ┌──────────┐                 ┌──────────┐
              │  COMPRA  │                 │  EMAIL   │
              │          │                 │ recupera │
              └──────────┘                 └──────────┘`}
            </pre>

            <SectionLabel>Según de dónde viene la persona</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {CONNECTION_PATHS.map((path) => (
                <div
                  key={path.origen}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 14,
                    border: '1px solid rgba(17,24,39,0.08)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: 12,
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: '0 0 2px',
                        fontSize: 10,
                        fontWeight: 800,
                        color: TEXT_MUTED,
                        letterSpacing: '0.06em',
                      }}
                    >
                      ORIGEN
                    </p>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 800 }}>{path.origen}</p>
                  </div>
                  <div style={{ textAlign: 'center', color: BRAND_PURPLE, fontWeight: 900 }}>
                    →
                  </div>
                  <div>
                    <p
                      style={{
                        margin: '0 0 2px',
                        fontSize: 10,
                        fontWeight: 800,
                        color: TEXT_MUTED,
                        letterSpacing: '0.06em',
                      }}
                    >
                      DESTINO
                    </p>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 800 }}>{path.destino}</p>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <p style={{ margin: 0, fontSize: 13, color: TEXT_SEC, lineHeight: 1.5 }}>
                      {path.rol}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <section
            style={{
              background: `linear-gradient(135deg, ${BRAND_PURPLE} 0%, #6d56b8 100%)`,
              borderRadius: 20,
              padding: '28px 26px',
              marginBottom: 24,
              color: '#fff',
            }}
          >
            <SectionLabel light>La regla de oro</SectionLabel>
            <p style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 800, lineHeight: 1.45 }}>
              Dolor específico → confianza en el doctor → producto correcto → compra con FUNCION+
            </p>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, opacity: 0.92 }}>
              No vendemos suplementos genéricos. Cada pieza del ecosistema — test, landing, home o
              PDP — repite el mismo mensaje: el protocolo del Dr. Bello para un problema concreto.
              Todo converge en la compra.
            </p>
          </section>
        </div>

        {/* ═══════════════════════════════════════════ */}
        {/* CIERRE DE VENTA */}
        {/* ═══════════════════════════════════════════ */}
        <div id="cierre">
          <SystemDivider
            numero="04"
            titulo="Cierre de venta y retención"
            subtitulo="Checkout, pagos, correos y panel de control"
            color="#1A3A5C"
          />

          <Card>
            <SectionLabel>Checkout y pago</SectionLabel>
            <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              El último paso. Si falla aquí, se pierde la venta — por eso está optimizado para
              Colombia y sin fricción.
            </p>
            <ul style={{ margin: 0, paddingLeft: 22, fontSize: 14, lineHeight: 1.85, color: TEXT_SEC }}>
              <li>Checkout en <strong style={{ color: TEXT }}>español</strong> — más confianza.</li>
              <li>Sin botón «Iniciar sesión» — menos pasos.</li>
              <li>Cupón <strong style={{ color: TEXT }}>FUNCION+</strong> activo (10% OFF).</li>
              <li>Pago online configurado (Bold).</li>
              <li>
                <strong style={{ color: TEXT }}>Contraentrega Dropi:</strong> pendiente. Para
                activarlo hace falta tener claro el <strong style={{ color: TEXT }}>stock
                disponible</strong> (unidades) de creatina, glicinato y omega para sincronizar
                inventario.
              </li>
            </ul>
          </Card>

          <Card>
            <SectionLabel>Automatización de correos (activa)</SectionLabel>
            <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              Todo configurado en el panel de Shopify (Marketing + Forms). Si alguien no compra
              hoy, el sistema sigue trabajando para convertirla después.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ padding: '16px 18px', borderRadius: 14, background: PANEL_BG }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 15 }}>Recuperación de carritos abandonados</strong>
                  <StatusPill estado="done" />
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>
                  Correo en checkout + no paga → Shopify les recuerda terminar la compra.
                </p>
              </div>
              <div style={{ padding: '16px 18px', borderRadius: 14, background: PANEL_BG }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 15 }}>Email de bienvenida</strong>
                  <StatusPill estado="done" />
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>
                  Al suscribirse: gracias + promesa de descuentos exclusivos de FuncionA+.
                </p>
              </div>
              <div style={{ padding: '16px 18px', borderRadius: 14, background: PANEL_BG }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 15 }}>Popup captura de correo</strong>
                  <StatusPill estado="done" />
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>
                  Activo en Shopify Forms. Al enviar: «Listo. Usa FUNCION+ y obtén 10%».
                </p>
                <PopupScreenshot caption="Popup en la tienda: «Obtén promociones exclusivas»." />
              </div>
              <div style={{ padding: '16px 18px', borderRadius: 14, background: PANEL_BG }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 15 }}>Newsletter al pie</strong>
                  <StatusPill estado="done" />
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: TEXT_SEC }}>
                  Captación en home y PDPs. Misma lista de correos del panel.
                </p>
              </div>
            </div>
          </Card>

          <Card id="panel">
            <SectionLabel>Panel de control Shopify — qué puedes hacer</SectionLabel>
            <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.65, color: TEXT_SEC }}>
              Desde <strong style={{ color: TEXT }}>admin.shopify.com</strong> gestionas promos,
              correos y clientes sin tocar código.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PANEL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.titulo}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 12,
                    background: PANEL_BG,
                    borderLeft: '3px solid #16A34A',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <strong style={{ fontSize: 14 }}>{cap.titulo}</strong>
                    <StatusPill estado="done" />
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: TEXT_SEC, lineHeight: 1.55 }}>
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Mensajes clave de marca</SectionLabel>
            <ul style={{ margin: 0, paddingLeft: 22, fontSize: 14, lineHeight: 1.85, color: TEXT_SEC }}>
              <li>No vendemos suplementos genéricos. Vendes el protocolo del Dr. Bello.</li>
              <li>Cada producto resuelve un dolor concreto (sueño, energía, cerebro).</li>
              <li>FUNCION+ es el gancho de descuento en toda la experiencia.</li>
              <li>Tono: cercano, médico pero humano. Sin prometer curas.</li>
              <li>Colombia: envío, INVIMA, garantía 30 días — siempre como confianza.</li>
            </ul>
          </Card>
        </div>

        {/* ESTADO */}
        <Card id="estado">
          <SectionLabel>Resumen de estado del proyecto</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {ECOMMERCE_STATUS.map((row) => (
              <div
                key={row.area}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: PANEL_BG,
                  fontSize: 14,
                }}
              >
                <span style={{ fontWeight: 700 }}>{row.area}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, color: TEXT_MUTED }}>{row.nota}</span>
                  <StatusPill estado={row.estado} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <p
          style={{
            margin: 0,
            fontSize: 11,
            color: TEXT_MUTED,
            lineHeight: 1.6,
            textAlign: 'center',
          }}
        >
          Guía interna FuncionA+ · Herramientas educativas orientativas · No sustituyen consulta
          médica
        </p>
      </main>
    </div>
  )
}
