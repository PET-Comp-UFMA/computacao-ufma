import Breadcrumb from '@/components/layout/Breadcrumb';
import PageBanner from '@/components/layout/PageBanner';
import type { Metadata } from 'next'

//Importando componentes de notícias
import AgendaSemestre, { EventoAgenda } from '@/components/noticias/AgendaSemestre';
import UltimasNoticias from '@/components/noticias/UltimasNoticias';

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
    slug: 'feira-de-profissoes-ufma-ciencia-da-computacao',
    titulo: 'Feira de Profissões da UFMA recebe grande público externo no estande da Computação',
    resumo: 'O PETComp participou da 10 edição da Feira de Profissões, apresentando a área de Computação e Inteligência Artificial para estudantes.',
    data: '02/10/2026',
    curso: 'Ciência da Computação',
    imagemUrl: '/images/noticias/noticia3.png',
    tempoLeitura: '3 min de leitura',
    conteudo: [
      'Estudantes interessados em Ciência da Computação passaram pelo estande para entender como funciona a formação teórica e prática na área.',
      'Durante o evento, a equipe mostrou exemplos de projetos desenvolvidos por alunos e explicou como funcionam grupos de estudo, iniciação científica e competições.',
      'A participação reforçou o contato direto entre os cursos da UFMA e os candidatos que buscam ingressar na área tecnológica.',
    ],
  },
  {
    slug: 'maratona-de-programacao-ufma-2026',
    titulo: 'Equipes da Computação da UFMA participam da Maratona de Programação',
    resumo: 'Estudantes resolveram desafios de algoritmos e estruturas de dados sob limite de tempo em mais uma edição da competição.',
    data: '18/10/2026',
    curso: 'Ciência da Computação',
    imagemUrl: '/images/noticias/noticia1.png',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'Times formados por alunos de computação da UFMA encararam horas de resolução de problemas voltados a grafos, programação dinâmica e otimização.',
      'Além do desempenho técnico, a maratona exige trabalho em equipe, leitura rápida de enunciados e estratégia para escolher a ordem das questões.',
      'Os treinos realizados ao longo do semestre prepararam os participantes para lidar com a pressão da prova e trocar experiências com outras equipes.',
    ],
  },
  {
    slug: 'semana-academica-palestras-ia-e-dados',
    titulo: 'Semana Acadêmica reúne palestras e oficinas sobre Inteligência Artificial e Dados',
    resumo: 'Encontro trouxe discussões sobre aplicações práticas de modelos, análise de dados e trajetória profissional na computação.',
    data: '24/10/2026',
    curso: 'Inteligência Artificial',
    imagemUrl: '/images/noticias/noticia2.png',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'A programação contou com apresentações e oficinas que abordaram desde fundamentos de dados até aplicações atuais de Inteligência Artificial.',
      'Estudantes de diferentes períodos puderam acompanhar exemplos reais de projetos e conversar com palestrantes sobre desafios do mercado e da pesquisa.',
      'O evento também serviu como espaço de integração entre turmas, laboratórios e grupos estudantis da área.',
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
  },
  {
    slug: 'oficina-de-git-e-fluxo-colaborativo-para-calouros',
    titulo: 'Oficina prática apresenta Git, GitHub e organização de projetos web',
    resumo: 'Encontro introdutório mostrou como versionar código, trabalhar em equipe e evitar conflitos no dia a dia de desenvolvimento.',
    data: '04/11/2026',
    curso: 'Todos os cursos',
    imagemUrl: '/images/noticias/noticia1.png',
    tempoLeitura: '3 min de leitura',
    conteudo: [
      'Durante a oficina, os participantes praticaram comandos essenciais do Git e aprenderam como organizar commits, branches e pull requests.',
      'A atividade foi pensada para quem está começando a trabalhar em projetos coletivos e precisa de um fluxo seguro para testar mudanças.',
      'Com exemplos práticos, os alunos viram como o versionamento facilita desfazer alterações e manter o histórico do código claro.',
    ],
  },
  {
    slug: 'mostra-de-iniciacao-cientifica-e-tccs',
    titulo: 'Mostra reúne apresentações de iniciação científica e trabalhos de conclusão',
    resumo: 'Pesquisadores e graduandos expuseram resultados de investigações nas áreas de sistemas, redes e aprendizado de máquina.',
    data: '10/11/2026',
    curso: 'Ciência da Computação',
    imagemUrl: '/images/noticias/noticia2.png',
    tempoLeitura: '3 min de leitura',
    conteudo: [
      'A mostra reuniu trabalhos desenvolvidos ao longo do ano em laboratórios de pesquisa e projetos finais de curso.',
      'As apresentações permitiram que outros estudantes conhecessem temas investigados na instituição e vissem como nasce uma pesquisa acadêmica.',
      'A troca de perguntas e feedbacks fortaleceu o diálogo entre discentes, orientadores e visitantes.',
    ],
  },
  {
    slug: 'hackathon-de-solucoes-universitarias-ufma',
    titulo: 'Hackathon propõe protótipos para facilitar a rotina acadêmica na UFMA',
    resumo: 'Equipes tiveram um fim de semana para idealizar e prototipar soluções digitais voltadas a problemas reais da comunidade.',
    data: '16/11/2026',
    curso: 'Inteligência Artificial',
    imagemUrl: '/images/noticias/noticia3.png',
    tempoLeitura: '4 min de leitura',
    conteudo: [
      'Divididos em grupos, os participantes mapearam gargalos do dia a dia universitário e construíram protótipos funcionais em tempo limitado.',
      'O desafio estimulou escolhas rápidas de arquitetura, divisão de tarefas e apresentação clara do problema e da solução proposta.',
      'Ao final, cada equipe demonstrou seu projeto e recebeu comentários sobre viabilidade técnica e impacto para os usuários.',
    ],
  },
  {
    slug: 'encontro-de-integracao-dos-cursos-de-computacao',
    titulo: 'Encontro de integração aproxima alunos de ABI, Ciência da Computação e IA',
    resumo: 'Iniciativa promoveu troca de experiências entre períodos, apresentação de grupos estudantis e rodas de conversa.',
    data: '22/11/2026',
    curso: 'Todos os cursos',
    imagemUrl: '/images/noticias/noticia1.png',
    tempoLeitura: '2 min de leitura',
    conteudo: [
      'O encontro reuniu estudantes de diferentes semestres para conversar sobre trilhas de formação, estágios e participação em projetos.',
      'Calouros puderam ouvir relatos diretos de quem já passou pelas primeiras disciplinas e tirar dúvidas sobre organização dos estudos.',
      'A proposta foi fortalecer o senso de comunidade entre os estudantes e ampliar a rede de apoio dentro da área de Computação.',
    ],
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