import { getPayload } from 'payload'
import config from '@payload-config'
import { SECOES_DOCUMENTOS } from '@/collections/secoesDocumentos'
import type { SecaoDocumentos } from './Document'
import type { OpcaoCurso } from './BarraFiltroCurso'

export async function buscarDocumentos(): Promise<{
  secoes: SecaoDocumentos[]
  cursos: OpcaoCurso[]
}> {
  const payload = await getPayload({ config })

  const [documentos, cursos] = await Promise.all([
    payload.find({ collection: 'documentos', depth: 0, pagination: false, sort: '-createdAt' }),
    payload.find({ collection: 'cursos', depth: 0, pagination: false, sort: 'nome' }),
  ])

  const secoes: SecaoDocumentos[] = SECOES_DOCUMENTOS.map((secao) => ({
    id: secao.id,
    titulo: secao.titulo,
    documentos: documentos.docs
      .filter((d) => d.secao === secao.id)
      .flatMap((d) =>
        d.url
          ? [
              {
                id: String(d.id),
                title: d.titulo,
                url: d.url,
                fileName: d.filename ?? d.titulo,
                // com depth: 0 vem só o id, mas o typeof cobre o tipo gerado
                curso: (d.cursos ?? []).map((c) => String(typeof c === 'object' ? c.id : c)),
              },
            ]
          : [],
      ),
  }))

  const opcoesCursos: OpcaoCurso[] = [
    { valor: '', nome: 'Todos' },
    ...cursos.docs.map((c) => ({ valor: String(c.id), nome: c.nome })),
  ]

  return { secoes, cursos: opcoesCursos }
}