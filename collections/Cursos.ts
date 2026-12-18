import {
  APIError,
  type CollectionBeforeDeleteHook,
  type CollectionConfig,
  type CollectionSlug,
} from 'payload'
import { ehAdmin } from './acesso'

// Coleções que têm um campo "cursos" (relationship).
// Coleção nova que aponte para cursos? Acrescente uma linha aqui,
// mas só depois de criar o campo "cursos" nela.
const COLECOES_QUE_USAM_CURSOS: CollectionSlug[] = ['documentos']

// Bloqueia a exclusão de um curso que ainda está ligado a algum registro
// e mostra no painel onde ele está em uso.
const bloquearSeEmUso: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const usos: string[] = []

  for (const colecao of COLECOES_QUE_USAM_CURSOS) {
    const { config } = req.payload.collections[colecao]

    // Coleção com rascunho guarda dois lados: publicada e último rascunho
    const lados = config.versions?.drafts ? [false, true] : [false]
    const achados = new Map<number | string, Record<string, unknown>>()

    for (const draft of lados) {
      const { docs } = await req.payload.find({
        collection: colecao,
        where: { cursos: { equals: id } },
        draft,
        depth: 0,
        pagination: false,
        req, // mesma transação da exclusão
      })
      // O Map evita listar o mesmo registro duas vezes
      for (const doc of docs) achados.set(doc.id, { ...doc })
    }

    // Nome mostrado no painel (ex.: título do documento); sem ele, o id
    const campoTitulo = config.admin.useAsTitle ?? 'id'
    for (const [docId, valores] of achados) {
      const titulo = valores[campoTitulo]
      usos.push(typeof titulo === 'string' ? titulo : `#${docId}`)
    }
  }

  if (usos.length > 0) {
    throw new APIError(
      `Este curso está em uso em: ${usos.join(', ')}. Remova o curso de lá antes de apagar.`,
      400,
      null,
      true, // true = a mensagem aparece para quem está no painel
    )
  }
}

export const Cursos: CollectionConfig = {
  slug: 'cursos',
  labels: { singular: 'Curso', plural: 'Cursos' },
  admin: {
    useAsTitle: 'nome',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => ehAdmin(user),
    update: ({ req: { user } }) => ehAdmin(user),
    delete: ({ req: { user } }) => ehAdmin(user),
  },
  hooks: {
    beforeDelete: [bloquearSeEmUso],
  },
  fields: [
    {
      name: 'nome',
      label: 'Nome do curso',
      type: 'text',
      required: true,
    },
  ],
}