import { Suspense } from 'react'
import { notFound } from 'next/navigation'

// Uma lista só, usada para gerar as páginas e para reconhecer curso inexistente
const cursosComCurriculo = ['cc', 'ia', 'licenciatura']

type CurriculoProps = {
  params: Promise<{ curso: string }>
}

// Faz a primeira visita a um curso desconhecido responder 404 de verdade
export const ensureStatic = 'navigation'

export function generateStaticParams() {
  return cursosComCurriculo.map((curso) => ({ curso }))
}

// Só esta parte espera o curso; fica dentro do <Suspense> lá embaixo
async function CurriculoConteudo({ params }: CurriculoProps) {
  const { curso } = await params

  if (!cursosComCurriculo.includes(curso)) {
    notFound()
  }

  return <h1>Currículo: {curso}</h1>
}

export default function Curriculo({ params }: CurriculoProps) {
  return (
    <Suspense>
      <CurriculoConteudo params={params} />
    </Suspense>
  )
}
