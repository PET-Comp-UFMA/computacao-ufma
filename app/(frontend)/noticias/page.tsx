import Breadcrumb from '@/components/layout/Breadcrumb';
import PageBanner from '@/components/layout/PageBanner';
import type { Metadata } from 'next'

//Importando componentes de notícias
import AgendaSemestre, { EventoAgenda } from '@/components/noticias/AgendaSemestre';
import UltimasNoticias from '@/components/noticias/UltimasNoticias';
import { buscarNoticias } from '@/components/noticias/buscar';

export const metadata: Metadata = {
  title: 'Notícias | Computação UFMA',
  description:'Acompanhe as últimas notícias, eventos e oportunidades dos cursos de Computação da UFMA.',
}

const AGENDA_MOCK: EventoAgenda[] = [
  {
    dia: '04',
    mes: 'OUT',
    evento: 'Início das Matrículas',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  {
    dia: '10',
    mes: 'OUT',
    evento: 'Início das aulas',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  {
    dia: '14',
    mes: 'OUT',
    evento: 'Fim do prazo de trancamento',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  {
    dia: '20',
    mes: 'OUT',
    evento: 'Início das Matrículas',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
];

export default async function Noticias() {
  // Só as publicadas, da mais nova para a mais antiga
  const noticias = await buscarNoticias()

  return (
    <main className="bg-fundo text-texto-escuro">

      <PageBanner
        imagem="/images/foto_entrada_ccet.png"
        titulo="Notícias"
        subtitulo="Confira as últimas notícias sobre os cursos e próximas datas importantes."
      >
        <Breadcrumb
          itens={[
            { nome: 'Início', href: '/' },
            { nome: 'Notícias' },
          ]}
        />
      </PageBanner>

      <AgendaSemestre eventos={AGENDA_MOCK} />
      <UltimasNoticias noticias={noticias} compacto={false}/>
      
    </main>
  );
}