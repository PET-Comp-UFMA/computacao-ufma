import { Suspense } from 'react'

// Biblioteca de ícones
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

// Ícones usados na página
import { faWhatsapp} from '@fortawesome/free-brands-svg-icons'
import { faLink, faShareNodes} from '@fortawesome/free-solid-svg-icons'

// Importações do Next.js
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

// Importação de outros arquivos
import { NOTICIAS_MOCK } from '@/app/(frontend)/noticias/page';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Seta from '@/components/ui/Seta';
import PageBanner from '@/components/layout/PageBanner';

// Faz a primeira visita a um slug desconhecido responder 404 de verdade
export const ensureStatic = 'navigation'

export function generateStaticParams() {
  return NOTICIAS_MOCK.map((noticia) => ({ slug: noticia.slug }));
}

import type { Metadata } from 'next'

//Com essa maracutaia aqui cada notícia usa o próprio titulo e resumo para aparecer bonitinho
//Ele pega a própria rota da notícia e usa para virar o title
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string}>
}): Promise<Metadata> {
  const { slug } = await params
  const noticia = NOTICIAS_MOCK.find((item) => item.slug === slug)

  if(noticia === undefined){
    notFound()
  }
  return {
    title: `${noticia.titulo} | Computação UFMA`,
    description: noticia.resumo,
  }
}

async function NoticiaConteudo({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const noticia = NOTICIAS_MOCK.find((item) => item.slug === slug);
  if (!noticia) {
    notFound();
  }

  return (
    <main className="bg-fundo text-texto-escuro">
      <PageBanner
              imagem="/images/foto_entrada_ccet.png"
              titulo="Notícias"
              tituloTag='p'
              subtitulo="Confira as últimas notícias sobre os cursos e próximas datas importantes."
            >
              <Breadcrumb
                itens={[
                  { nome: 'Início', href: '/' },
                  { nome: 'Notícias' },
                ]}
              />
        </PageBanner>

    <section className="mx-auto max-w-7xl px-4 py-10">

      {/* Botão de voltar para a página de notícias */}
      <div className="mb-6">
        <Link
          href="/noticias"
          className="inline-flex items-center gap-2 rounded-full border border-verde-claro px-4 py-2 text-sm font-medium text-verde-claro transition-colors hover:bg-verde-claro/10"
        >
          <Seta className="size-4 shrink-0 rotate-180" />
          <span>Voltar para Notícias</span>
        </Link>
      </div>
      
      {/* Informações da notícia */}
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-texto-escuro sm:text-sm">
        <span>{noticia.data}</span>
        <span>|</span>
        <span>{noticia.curso}</span>
        <span>|</span>
        <span>{noticia.tempoLeitura}</span>
      </div>
      
      {/* Título e resumo da notícia */}
      <h1 className="mb-4 text-3xl font-bold leading-tight text-azul-escuro md:text-4xl">
        {noticia.titulo}
      </h1>

      <p className="mb-8 text-base leading-relaxed text-texto-escuro md:text-lg">
        {noticia.resumo}
      </p>

      <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-3xl">
        <Image
          src={noticia.imagemUrl}
          alt={noticia.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      {/* Conteúdo da notícia */}
      <article className="space-y-4 text-xl leading-relaxed text-texto-escuro ">
        {noticia.conteudo.map((paragrafo, index) => (
          <p key={index}>{paragrafo}</p>
        ))}
      </article>
      
      {/* Divisor entre o conteúdo da notícia e a seção de compartilhamento */}
      <div className="mt-8 border-t border-divisoria"></div>

      <div className="mt-10 flex items-center gap-3">
        <span className="text-base font-semibold">Compartilhe:</span>
        <div className='flex gap-5 items-center text-verde-claro '>
          <Link href="#"><FontAwesomeIcon icon={faWhatsapp} 
          className='w-11 h-11 rounded-lg border border-verde-claro p-2'/></Link>
          <Link href="#"><FontAwesomeIcon icon={faLink}
          className='w-11 h-11 rounded-lg border border-verde-claro p-2'/></Link>
          <Link href="#"><FontAwesomeIcon icon={faShareNodes}
          className='w-11 h-11 rounded-lg border border-verde-claro p-2'/></Link>
        </div>
      </div>

    </section>
  </main>  
  );
}

export default function Noticia({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense>
      <NoticiaConteudo params={params} />
    </Suspense>
  )
}
