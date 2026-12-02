import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import PaginaGrupo from '@/components/ui/PaginaGrupo'
import { gruposExtensao } from '@/components/extensao/dados'

type GrupoPageProps = { params: Promise<{ slug: string }> }

function buscarGrupo(slug: string) {
  const grupo = gruposExtensao.find(item => item.id === slug)
  if (!grupo) notFound()
  return grupo
}

export function generateStaticParams() {
  return gruposExtensao.map(grupo => ({ slug: grupo.id }))
}

export async function generateMetadata({ params }: GrupoPageProps): Promise<Metadata> {
  const { slug } = await params
  const grupo = buscarGrupo(slug)
  return {
    title: `${grupo.nome} | Extensão | Computação UFMA`,
    description: grupo.descricao,
  }
}

export default async function GrupoPage({ params }: GrupoPageProps) {
  const { slug } = await params
  const grupo = buscarGrupo(slug)

  return (
    <main className="bg-fundo text-texto-escuro">
      <PageBanner
        imagem="/images/foto_entrada_ccet.png"
        titulo="Extensão"
        tituloTag="p"
        subtitulo="Conheça as ligas e os grupos de Computação"
      >
        <Breadcrumb itens={[
          { nome: 'Início', href: '/' },
          { nome: 'Extensão', href: '/extensao' },
          { nome: grupo.nome },
        ]} />
      </PageBanner>
      <div style={{ backgroundImage: `linear-gradient(to bottom, ${grupo.cor}66, transparent 40rem)` }}>
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 lg:py-14">
          <Link
            href="/extensao"
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-verde-escuro px-4 py-2 text-sm font-medium text-verde-escuro transition-colors hover:bg-verde-claro/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro"
          >
            <span aria-hidden="true">←</span>
            Voltar para Extensão
          </Link>
          <PaginaGrupo grupo={grupo} rotulos={grupo.rotulos} />
        </div>
      </div>
    </main>
  )
}
