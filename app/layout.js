import { Montserrat, Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

/** Tipografía geométrica para portadas tipo mock clínico */
const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata = {
  title: 'Dr. Bello — Tests de salud',
  description: 'Evaluaciones orientativas de bienestar',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} ${montserrat.variable}`}>{children}</body>
    </html>
  )
}
