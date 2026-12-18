import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import PaginaGrupo from '@/components/ui/PaginaGrupo'
import Seta from '@/components/ui/Seta'
import { buscarGrupoExtensao, buscarGruposExtensao} from '@/components/extensao/buscar'
import { Suspense } from 'react'

type GrupoPageProps = { params: Promise<{ slug: string }> }

async function grupoOu404(slug: string) {
  const grupo = await buscarGrupoExtensao(slug);
  if (!grupo) notFound()
  return grupo
}

// Faz a primeira visita a um slug desconhecido responder 404 de verdade
export const ensureStatic = 'navigation'

export async function generateStaticParams() {
  const { ligas, oportunidades } = await buscarGruposExtensao();
  const grupos = [...ligas, ...oportunidades];

  if (grupos.length === 0) return [{ slug: '__nenhum__' }];
  return grupos.map(grupo => ({ slug: grupo.slug }));
}

export async function generateMetadata({ params }: GrupoPageProps): Promise<Metadata> {
  const { slug } = await params
  const grupo = await grupoOu404(slug);
  return {
    title: `${grupo.nome} | Extensão | Computação UFMA`,
    description: grupo.descricao,
  }
}

// Só esta parte espera o slug; o resto da página pode ser enviado na hora.
async function ConteudoGrupo({ params }: GrupoPageProps) {
  const { slug } = await params
  const grupo = await grupoOu404(slug);

  return (
    <>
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
            <Seta className="size-4 shrink-0 rotate-180" />
            Voltar para Extensão
          </Link>
          <PaginaGrupo grupo={grupo} rotulos={grupo.rotulos} />
        </div>
      </div>
    </>
  )
}

export default function GrupoPage({ params }: GrupoPageProps) {
  return (
    <main className="bg-fundo text-texto-escuro">
      <Suspense>
        <ConteudoGrupo params={params} />
      </Suspense>
    </main>
  )
}
