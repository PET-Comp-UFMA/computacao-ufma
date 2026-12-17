import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import PaginaGrupo from '@/components/ui/PaginaGrupo'
import Seta from '@/components/ui/Seta'
import { buscarLaboratorio, buscarLaboratorios } from '@/components/pesquisa/laboratorios/buscar'
import { Suspense } from 'react'

type LaboratorioPageProps = {
  params: Promise<{ slug: string }>
}

// Busca no banco; se o slug não existir, responde com a página 404
async function laboratorioOu404(slug: string) {
  const laboratorio = await buscarLaboratorio(slug)

  if (!laboratorio) notFound()

  return laboratorio
}

export const ensureStatic = 'navigation'

// Gera no build uma página para cada laboratório cadastrado no painel
export async function generateStaticParams() {
  const laboratorios = await buscarLaboratorios()

  // Com cacheComponents, o Next exige pelo menos um slug no build.
  // Num banco novo (ex.: o primeiro deploy) ainda não há laboratórios: aí vai
  // um slug que nunca existe (o painel não aceita "_"), e a página responde 404.
  if (laboratorios.length === 0) return [{ slug: '__nenhum__' }]

  return laboratorios.map(laboratorio => ({ slug: laboratorio.slug }))
}

export async function generateMetadata({ params }: LaboratorioPageProps): Promise<Metadata> {
  const { slug } = await params
  const laboratorio = await laboratorioOu404(slug)

  return {
    title: `${laboratorio.nome} | Computação UFMA`,
    description: laboratorio.descricao,
  }
}

async function ConteudoLaboratorio({ params }: LaboratorioPageProps) {
  const { slug } = await params
  const laboratorio = await laboratorioOu404(slug)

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
