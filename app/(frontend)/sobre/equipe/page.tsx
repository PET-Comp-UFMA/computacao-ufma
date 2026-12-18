import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import { Card } from '@/components/sobre/equipe/Card'
import AbasDocentes from '@/components/sobre/equipe/AbasDocentes'
import { buscarEquipe } from '@/components/sobre/equipe/buscar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:'Equipe | Computação UFMA',
  description: ' Conheça a coordenação e o corpo docente dos cursos de Computação da UFMA.',
}

export default async function Equipe() {
  const { coordenacao, ativos, aposentados } = await buscarEquipe()

  return (
    <main>
      <PageBanner
        imagem="/images/foto_porta_ccet.png"
        titulo="Equipe"
        subtitulo="Confira os membros da coordenação e do corpo de docentes."
      >
        <Breadcrumb
          itens={[
            { nome: 'Início', href: '/' },
            { nome: 'Sobre' },
            { nome: 'Equipe' },
          ]}
        />
      </PageBanner>
      <section className="flex flex-col py-12 gap-y-5 bg-fundo">
        <span className="text-verde-claro px-6 font-sans font-semibold text-3xl">Coordenação</span>
        <div className="flex flex-row flex-wrap items-center justify-center">
          {coordenacao.map((docente, index) => (
            <Card key={index} {...docente} tema="claro" />
          ))}
      </div>
    </section>

    <AbasDocentes
      ativos={ativos}
      aposentados={aposentados}
    />

    </main>
  
  );
}