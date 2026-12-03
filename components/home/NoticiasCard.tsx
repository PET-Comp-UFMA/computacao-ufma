import UltimasNoticias from "../noticias/UltimasNoticias";
import Image from "next/image"
import Link from "next/link"

interface EventoAgenda {
  dia: string;
  mes: string;
  evento: string;
  periodo: string;
  curso: string;
}

const AGENDA: EventoAgenda[] = [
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

// Lista de notícias temporárias
export const NOTICIAS_MOCK = [
  {
    slug: 'feira-de-profissoes-ufma-abi',
    titulo: 'Feira de Profissões da UFMA recebe grande público externo no estande da Computação',
    resumo: 'O PETComp participou da 10 edição da Feira de Profissões, apresentando a área de Computação e Inteligência Artificial para estudantes.',
    data: '02/10/2026',
    curso: 'ABI',
    imagemUrl: '/images/noticias/noticia1.png',
    tempoLeitura: '3 min de leitura',
    conteudo: [
      'A 10ª edição da Feira de Profissões da UFMA reuniu estudantes do ensino médio e visitantes de várias escolas para conhecer de perto os cursos da universidade.',
      'No estande da Computação, o PETComp montou demonstrações práticas e conversou com os visitantes sobre lógica de programação, desenvolvimento de software e Inteligência Artificial.',
      'A atividade ajudou futuros calouros a tirarem dúvidas sobre a grade curricular, a rotina acadêmica e as oportunidades de pesquisa e extensão na UFMA.',
    ],
  },
  {
    slug: 'novos-integrantes-petcomp-2026-2',
    titulo: 'Novos integrantes para a equipe PETComp 2026.2',
    resumo: 'Onze integrantes foram selecionados para compor o grupo no próximo período, fortalecendo as atividades de ensino, pesquisa e extensão.',
    data: '02/10/2026',
    curso: 'Inteligência Artificial',
    imagemUrl: '/images/noticias/noticia2.png',
    tempoLeitura: '2 min de leitura',
    conteudo: [
      'Após as etapas do processo seletivo, onze novos integrantes foram aprovados para compor a equipe do PETComp no período 2026.2.',
      'Os novos membros passam a colaborar em projetos voltados ao apoio pedagógico na graduação, iniciativas de pesquisa e ações abertas à comunidade.',
      'A chegada da nova turma renova as frentes de trabalho do grupo e amplia o alcance das atividades ao longo do semestre.',
    ],
  },
  {
    slug: 'inscricoes-monitoria-programacao-2026-2',
    titulo: 'Abertas as inscrições para monitoria nas disciplinas introdutórias',
    resumo: 'Alunos veteranos podem se inscrever para auxiliar turmas iniciais no reforço de lógica e fundamentos de programação.',
    data: '29/10/2026',
    curso: 'ABI',
    imagemUrl: '/images/noticias/noticia3.png',
    tempoLeitura: '2 min de leitura',
    conteudo: [
      'As inscrições para monitoria contemplam disciplinas básicas que costumam marcar o início da adaptação de quem chega à graduação.',
      'Os monitores ajudam a tirar dúvidas em exercícios, revisar conceitos essenciais e acompanhar dificuldades comuns nas primeiras semanas de aula.',
      'Para quem participa, a monitoria também fortalece a didática, a revisão de conteúdos base e a troca com a coordenação e docentes.',
    ],
  }
];

export default function NoticiasCard(){
  return (
    <section className="flex items-center mx-auto bg-azul-escuro text-texto-claro">

      <UltimasNoticias noticias={NOTICIAS_MOCK}/>
      <section className="border w-[21%] mx-auto p-10 max-[1400px]:w-[40%] max-[1400px]:p-3 max-[1400px]:mx-3">
        <div className="flex text-center items-center mb-3">
          <Image className='bg-verde-claro w-11 p-1 rounded-md mr-3 max-[1400px]:w-8'
          src="/icons/calendario.svg"
          alt="Caledário" width={35} height={35}></Image>
          <h2 className="text-2xl font-bold tracking-tight max-[1400px]:text-[19px]">Agenda do Semestre</h2>
        </div>

        {AGENDA.map((item, index) => (
          <article key={index} className="grid grid-cols-[15%_10%_65%] items-center my-5">
            <div className="bg-verde-claro w-min rounded-md h-min justify-center items-center text-texto-claro px-2 m-auto max-[1400px]:px-1 max-[1400px]:text-[14px]">
              <p className="text-center">{item.dia}</p>
              <p>{item.mes}</p>
            </div>

            <span id="bolinha"className="z-10 h-3 w-3 rounded-full border-2 bg-verde-claro border-white m-auto"></span>

            <div className="max-[1400px]:text-[15px]">
              <p>{item.evento}</p>
              <p className="opacity-70">{item.periodo}</p>
            </div>
          </article>
        ))}
        <button className="mt-4 mx-auto text-center ">
        <Link 
        href = "#"
        className="flex gap-3 text-xl font-semibold hover:text-verde-claro transition-colors max-[1400px]:text-[18px]">
        Ver calendário completo 
        </Link>
        </button>
        
      </section>
    </section>
  );
}