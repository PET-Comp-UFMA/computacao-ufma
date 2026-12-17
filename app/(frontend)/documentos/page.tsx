import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import { type SecaoDocumentos } from "@/components/documentos/Document";
import DocumentsSection from '@/components/documentos/DocumentsSection';
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentos | Computação UFMA',
  description:'Consulte documentos acadêmicos, regulamentos e informações dos cursos de Computação da UFMA.',
}

const secoes: SecaoDocumentos[] = [
  {
    id: "projetos-pedagogicos",
    titulo: "Projetos Pedagógicos",
    documentos: [
      { id: "1", title: "PPC 2025", url: "/documents/ppc-2025.pdf", fileName: "ppc-2025.pdf", curso: ["abi"] },
      { id: "2", title: "PPC 2021", url: "/documents/ppc-2021.pdf", fileName: "ppc-2021.pdf", curso: ["cc"] },
      { id: "3", title: "Programa Pedagógico do Curso de 2016", url: "/documents/ppc-2016.pdf", fileName: "ppc-2016.pdf", curso: ["cc"] },
      { id: "15", title: "Matriz Curricular 2025", url: "/documents/matriz-curricular-2025.pdf", fileName: "matriz-curricular-2025.pdf", curso: ["cc"] },
      { id: "16", title: "Matriz Curricular 2021", url: "/documents/matriz-curricular-2021.pdf", fileName: "matriz-curricular-2021.pdf", curso: ["cc"] },
      { id: "18", title: "Resolução CONSEPE sobre Currículo", url: "/documents/resolucao-consepe.pdf", fileName: "resolucao-consepe.pdf", curso: ["cc"] },
    ],
  },
  {
    id: "regulamentos",
    titulo: "Regulamentos",
    documentos: [
      { id: "4", title: "Regulamento do Trabalho de Conclusão de Curso", url: "/documents/regulamento-tcc.pdf", fileName: "regulamento-tcc.pdf", curso: ["abi"] },
      { id: "5", title: "Regulamento de Estágio Supervisionado", url: "/documents/regulamento-estagio.pdf", fileName: "regulamento-estagio.pdf", curso: ["abi"] },
      { id: "6", title: "Regulamento de Atividades Complementares", url: "/documents/regulamento-atividades-complementares.pdf", fileName: "regulamento-atividades-complementares.pdf", curso: ["cc", "licenciatura", "ia"] },
      { id: "7", title: "Norma de Extensão Curricularizada", url: "/documents/norma-extensao.pdf", fileName: "norma-extensao.pdf", curso: ["cc"] },
      { id: "17", title: "Regimento Interno do Curso", url: "/documents/regimento-interno.pdf", fileName: "regimento-interno.pdf", curso: ["cc"] },
      { id: "20", title: "Manual do Estudante", url: "/documents/manual-estudante.pdf", fileName: "manual-estudante.pdf", curso: ["abi", "licenciatura"] },
    ],
  },
  {
    id: "atas",
    titulo: "Atas",
    documentos: [
      { id: "8", title: "Ata do Colegiado 01/2026", url: "/documents/ata-colegiado-01-2026.pdf", fileName: "ata-colegiado-01-2026.pdf", curso: ["cc"] },
      { id: "9", title: "Ata do Colegiado 02/2026", url: "/documents/ata-colegiado-02-2026.pdf", fileName: "ata-colegiado-02-2026.pdf", curso: ["ia"] },
      { id: "10", title: "Ata do Colegiado 03/2026", url: "/documents/ata-colegiado-03-2026.pdf", fileName: "ata-colegiado-03-2026.pdf", curso: ["ia", "licenciatura"] },
      { id: "11", title: "Ata do NDE 01/2026", url: "/documents/ata-nde-01-2026.pdf", fileName: "ata-nde-01-2026.pdf", curso: ["cc", "ia"] },
      { id: "12", title: "Ata do NDE 02/2026", url: "/documents/ata-nde-02-2026.pdf", fileName: "ata-nde-02-2026.pdf", curso: ["cc", "ia"] },
    ],
  },
  {
    id: "calendarios",
    titulo: "Calendários",
    documentos: [
      { id: "13", title: "Calendário Acadêmico 2026.1", url: "/documents/calendario-2026-1.pdf", fileName: "calendario-2026-1.pdf", curso: ["cc"] },
      { id: "14", title: "Calendário Acadêmico 2026.2", url: "/documents/calendario-2026-2.pdf", fileName: "calendario-2026-2.pdf", curso: ["cc", "ia", "licenciatura", "abi"] },
      { id: "19", title: "Edital de Monitoria 2026", url: "/documents/edital-monitoria-2026.pdf", fileName: "edital-monitoria-2026.pdf", curso: ["ia"] },
    ],
  },
]

export default function Documentos() {
  return (
    <main>
      <PageBanner
        imagem="/images/foto_entrada_ccet.png"
        titulo="Documentos"
        subtitulo="Veja os principais documentos, normas e termos dos nossos cursos."
      >
        <Breadcrumb
          itens={[
            { nome: 'Início', href: '/' },
            { nome: 'Documentos' },
          ]}
        />
      </PageBanner>

      <DocumentsSection
        sectionTitle="Documentos"
        sectionSubtitle="Acesso aos documentos oficiais, atas e regulamentos do curso"
        secoes={secoes}
      />
    </main>
  )
}
