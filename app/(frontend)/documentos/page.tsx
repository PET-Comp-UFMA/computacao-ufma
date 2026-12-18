import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import DocumentsSection from '@/components/documentos/DocumentsSection'
import { buscarDocumentos } from '@/components/documentos/buscar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentos | Computação UFMA',
  description: 'Consulte documentos acadêmicos, regulamentos e informações dos cursos de Computação da UFMA.',
}

// Provisório: enquanto a revalidação ao publicar não estiver ligada

export default async function Documentos() {
  const { secoes, cursos } = await buscarDocumentos()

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