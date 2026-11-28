import Breadcrumb from '@/components/layout/Breadcrumb';
import PageBanner from '@/components/layout/PageBanner';
import AgendaSemestre, { EventoAgenda } from '@/components/noticias/AgendaSemestre';
import {NoticiaProps} from '@/components/noticias/CardNoticia';
import UltimasNoticias from '@/components/noticias/UltimasNoticias';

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

const NOTICIAS_MOCK: NoticiaProps[] = [
  {
    slug: 'feira-de-profissoes-ufma-abi',
    titulo: 'Feira de Profissões da UFMA recebe grande público externo no estande da Computação',
    resumo: 'O PETComp participou da 10 edição da Feira de Profissões, apresentando a área de Computação e Inteligência Artificial para estudantes.',
    data: '02/10/2026',
    curso: 'ABI',
    imagemUrl: '/images/noticias/noticia1.png',
  },
  {
    slug: 'novos-integrantes-petcomp-2026-2',
    titulo: 'Novos integrantes para a equipe PETComp 2026.2',
    resumo: 'Onze integrantes foram selecionados para compor o grupo no próximo período, fortalecendo as atividades de ensino, pesquisa e extensão.',
    data: '02/10/2026',
    curso: 'Inteligência Artificial',
    imagemUrl: '/images/noticias/noticia2.png',
  },
  {
    slug: 'feira-de-profissoes-ufma-ciencia-da-computacao',
    titulo: 'Feira de Profissões da UFMA recebe grande público externo no estande da Computação',
    resumo: 'O PETComp participou da 10 edição da Feira de Profissões, apresentando a área de Computação e Inteligência Artificial para estudantes.',
    data: '02/10/2026',
    curso: 'Ciência da Computação',
    imagemUrl: '/images/noticias/noticia3.png',
  },
];

export default function Noticias() {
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
      <UltimasNoticias noticias={NOTICIAS_MOCK}/>
      
    </main>
  );
}