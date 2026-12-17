import CargaHorariaCard from '@/components/extensao/CargaHorariaCard';
import EntendaExtensaoCard from '@/components/extensao/EntendaExtensaoCard';
import Breadcrumb from '@/components/layout/Breadcrumb';
import PageBanner from '@/components/layout/PageBanner';
import OportunidadeCard from '@/components/extensao/OportunidadeCard';
import LigaCard from '@/components/extensao/LigaCard';
import ProjetoExtensaoCard from '@/components/extensao/ProjetoExtensaoCard';
import DuvidasFrequentes from '@/components/ui/DuvidasFrequentes';
import ContatoCard from '@/components/ui/ContatoCard';
import { buscarGruposExtensao } from '@/components/extensao/buscar';
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Extensão | Computação UFMA',
  description:'Conheça as ligas acadêmicas, os projetos e as atividades de extensão da Computação UFMA.',
}

const duvidasExtensao = [
  {
      id: 1,
      question: 'Como faço para participar de um projeto de extensão?',
      answer: '(VALIDAR INFOS) Entre em contato com o responsável pelo projeto e acompanhe as oportunidades divulgadas pela coordenação.',
  },
  {
      id: 2,
      question: 'Qual a diferença entre horas de extensão e atividades complementares?',
      answer: '(VALIDAR INFOSsss) As atividades de extensão envolvem ações junto à comunidade, enquanto as atividades complementares contribuem para a formação acadêmica do estudante.',
  },
  {
      id: 3,
      question: 'Como registro e acompanho minhas horas de extensão?',
      answer: ' (VALIDAR INFOS)As horas de extensão podem ser acompanhadas pelo SIGAA, após o registro e a validação das atividades realizadas.',
  },
  {
      id: 4,
      question: 'Posso aproveitar atividades realizadas fora da UFMA?',
      answer: ' (VALIDAR INFOS) Sim, desde que atendam aos requisitos institucionais e sejam aprovadas pela coordenação responsável',
  },
]

export default async function Extensao() {
  const { ligas, oportunidades } = await buscarGruposExtensao();
  return (
    <main>
      <PageBanner
        imagem="/images/foto_entrada_ccet.png"
        titulo="Extensão"
        subtitulo="Projetos que levam o conhecimento da Computação para além da sala de aula e aproximam a universidade da comunidade"
      >
        <Breadcrumb
          itens={[
            { nome: 'Início', href: '/' },
            { nome: 'Extensão' },
          ]}
        />

        <div className="lg:absolute lg:top-1/2 lg:right-16 lg:-translate-y-1/2">
          <CargaHorariaCard />
        </div>
      </PageBanner>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="py-12">
          <div>
            <div className="mb-3 h-1 w-16 rounded-full bg-verde-claro" />
            <h2 className="text-2xl font-bold text-texto-escuro md:text-3xl">
              Entenda a extensão
            </h2>
            <p className="mt-2 text-sm text-texto-escuro md:text-base">
              O essencial para participar, registrar e aproveitar suas horas.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <EntendaExtensaoCard
              iconeSrc="/icons/livro.svg"
              iconeAlt="Ícone de um livro aberto"
              titulo="O que é extensão?"
            >
              A extensão aproxima a universidade da sociedade por meio de
              programas, projetos e outras ações que permitem aplicar
              conhecimentos e contribuir com a comunidade. No curso, essas ações
              integram a Unidade Curricular de Extensão (UCE), componente
              obrigatório de 320 horas, equivalente a 10% da carga horária total
              da graduação.
            </EntendaExtensaoCard>

            <EntendaExtensaoCard
              iconeSrc="/icons/lista.svg"
              iconeAlt="Ícone de prancheta com lista"
              titulo="Quais atividades contam?"
            >
              A carga horária pode ser obtida em programas como PET e PIBITI,
              projetos de extensão e de PAD+, atividades das Ligas Acadêmicas,
              diretoria da atlética Lorde e diretoria ou projetos aprovados da
              empresa júnior Connecitas. Também são previstas a produção de
              cursos, oficinas e materiais audiovisuais, a colaboração em
              eventos e a participação em ações sociais. As horas dependem de
              comprovação e validação pela coordenação de extensão.
            </EntendaExtensaoCard>

            <EntendaExtensaoCard
              iconeSrc="/icons/relogio.svg"
              iconeAlt="Ícone de relógio"
              titulo="Como as horas são contabilizadas?"
            >
              Nas ações da UFMA, o docente responsável deve formalizar a
              atividade no SIGAA e registrar o estudante na equipe. Para ações
              externas, é necessário ter o plano de atividades aprovado
              previamente e solicitar aproveitamento pelo SIGAA, com declaração
              assinada e resumo da ação. As horas validadas ficam no banco de
              horas de extensão do SIGAA. Ao completar 320 horas, o estudante deve
              solicitar a matrícula na UCE à coordenação do curso ou de
              extensão.
            </EntendaExtensaoCard>
          </div>
        </section>

        <section className="py-12">
          <div>
            <div className="mb-3 h-1 w-16 rounded-full bg-verde-claro" />
            <h2 className="text-2xl font-bold text-texto-escuro md:text-3xl">
              Explore as oportunidades
            </h2>
            <p className="mt-2 text-sm text-texto-escuro/75 md:text-base">
              Conheça os projetos e ações de extensão em andamento
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {oportunidades.map(grupo => (
              <OportunidadeCard
                key={grupo.slug}
                logoSrc={grupo.logo}
                logoAlt={`Logo de ${grupo.nome}`}
                categoria={grupo.categoria}
                titulo={grupo.nome}
                subtitulo={grupo.nomeCompleto}
                href={`/extensao/${grupo.slug}`}
              >
                {grupo.sobre}
              </OportunidadeCard>
            ))}
          </div>
        </section>

        <section className="py-12">
          <div className="mb-3 h-1 w-16 rounded-full bg-verde-claro" />

          <h2 className="text-2xl font-bold text-texto-escuro md:text-3xl">
              Ligas de Computação
          </h2>

          <p className="mt-2 text-sm text-texto-escuro md:text-base">
              Conheça as ligas acadêmicas ativas do curso de Ciência da Computação da UFMA.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

              {ligas.map(grupo => (
                <LigaCard
                  key={grupo.slug}
                  logoSrc={grupo.logo}
                  logoAlt={`Logo de ${grupo.nome}`}
                  titulo={grupo.nome}
                  descricao={grupo.nomeCompleto}
                  categoria={grupo.categoria}
                  href={`/extensao/${grupo.slug}`}
                />
              ))}

          </div>
      </section>

      <section className='py-12'>
        <div className='mb-3 h-1 w-16 rounded-full bg-verde-claro' />

        <h2 className='text-2xl font-bold text-texto-escuro md:text-3xl'>
          Projetos de Extensão
        </h2>

        <p className='mt-2 text-sm text-texto-escuro md:text-base'>
          Conheça as iniciativas que aproximam a Computação da comunidade.
        </p>

        <div className='mt-8 flex flex-col gap-4'>

          <ProjetoExtensaoCard
          titulo="Informática para a Terceira Idade"
          descricao="Inclusão digital e aprendizado de informática para pessoas idosas."
          coordenacao="Portela e Inez"
          href="#"
          />

          <ProjetoExtensaoCard
            titulo="Projeto de Apoio às Ações Extensionistas do Grupo PET"
            descricao="Apoio às atividades de extensão desenvolvidas pelo PET junto à comunidade."
            coordenacao="Geraldo Braz Junior"
            href="#"
          />

          <ProjetoExtensaoCard
            titulo="TecnoInova Extensão"
            descricao="Descrição a confirmar."
            coordenacao="Geraldo Braz Junior"
            href="#"
          />  
        </div>



      </section>

      <section className="grid grid-cols-[2fr_1fr] items-start gap-12 py-12">
          <DuvidasFrequentes
              cor="cc"
              perguntas={duvidasExtensao}
          />

          <ContatoCard cor="cc" />
      </section>

      </div>
    </main>
  );
}
