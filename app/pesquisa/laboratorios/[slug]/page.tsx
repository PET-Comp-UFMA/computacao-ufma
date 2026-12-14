import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import PaginaGrupo from '@/components/ui/PaginaGrupo'
import Seta from '@/components/ui/Seta'
import { laboratorios } from '@/components/pesquisa/laboratorios/dados'
import { Suspense } from 'react'

type LaboratorioPageProps = {
  params: Promise<{ slug: string }>
}

function buscarLaboratorio(slug: string) {
  const laboratorio = laboratorios.find(item => item.id === slug)

  if (!laboratorio) notFound()

  return laboratorio
}

export const ensureStatic = 'navigation'

export function generateStaticParams() {
  return laboratorios.map(laboratorio => ({ slug: laboratorio.id }))
}

export async function generateMetadata({ params }: LaboratorioPageProps): Promise<Metadata> {
  const { slug } = await params
  const laboratorio = buscarLaboratorio(slug)

  return {
    title: `${laboratorio.nome} | Computação UFMA`,
    description: laboratorio.descricao,
  }
}

async function ConteudoLaboratorio({ params }: LaboratorioPageProps) {
  const { slug } = await params
  const laboratorio = buscarLaboratorio(slug)

  return (
    <main className="bg-fundo text-texto-escuro">
      <PageBanner
        imagem="/images/foto_entrada_ccet.png"
        titulo="Laboratórios"
        tituloTag="p"
        subtitulo="Conheça nossos espaços de pesquisa"
      >
        <Breadcrumb
          itens={[
            { nome: 'Início', href: '/' },
            { nome: 'Pesquisa' },
            { nome: 'Laboratórios', href: '/pesquisa/laboratorios' },
            { nome: laboratorio.nome },
          ]}
        />
      </PageBanner>
      <div style={{ backgroundImage: `linear-gradient(to bottom, ${laboratorio.cor}66, transparent 40rem)` }}>
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 lg:py-14">
          <Link
            href="/pesquisa/laboratorios"
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-verde-escuro px-4 py-2 text-sm font-medium text-verde-escuro transition-colors hover:bg-verde-claro/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro"
          >
            <Seta className="size-4 shrink-0 rotate-180" />
            Voltar para Laboratórios
          </Link>
          <PaginaGrupo grupo={laboratorio} />
        </div>
      </div>
    </main>
  )
}

export default function LaboratorioPage({ params }: LaboratorioPageProps) {
  return (
    <Suspense fallback={null}>
      <ConteudoLaboratorio params={params} />
    </Suspense>
  )
}
