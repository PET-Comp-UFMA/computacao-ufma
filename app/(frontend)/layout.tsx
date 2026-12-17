import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Computação UFMA',
  description: 'Coordenação dos cursos de Computação da UFMA',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={poppins.variable} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <Suspense fallback={<header className="h-20 bg-azul-escuro" />}>
          <Header />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  )
}
