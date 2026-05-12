import Link from 'next/link'

export default function HomePage() {
  const links = [
    { href: '/magnesio', label: 'Test de magnesio' },
    { href: '/fatiga-cerebral', label: 'Test de fatiga cerebral' },
    { href: '/alzheimer', label: 'Test de memoria (factores)' },
    { href: '/migrana', label: 'Test de migraña' },
  ]

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: 32,
        fontFamily: 'var(--font-poppins), system-ui, sans-serif',
        maxWidth: 480,
        margin: '0 auto',
      }}
    >
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>Dr. Bello — tests</h1>
      <p style={{ marginBottom: 24, color: '#444', lineHeight: 1.5 }}>
        Elige una evaluación orientativa para abrir la experiencia completa.
      </p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {links.map((l) => (
          <li key={l.href} style={{ marginBottom: 12 }}>
            <Link
              href={l.href}
              style={{
                display: 'block',
                padding: '14px 18px',
                borderRadius: 8,
                background: '#eee',
                color: '#111',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
