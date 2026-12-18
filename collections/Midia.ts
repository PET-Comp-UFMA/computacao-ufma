import {
  APIError,
  type Access,
  type CollectionBeforeDeleteHook,
  type CollectionConfig,
  type CollectionSlug,
} from 'payload'
import { ehAdmin, estaLogado } from './acesso'
import { renovarAoApagar, renovarAoSalvar } from './revalidar'

// Onde as imagens são usadas: a coleção e os seus campos de imagem.
// Campo dentro de lista usa ponto: 'fotos.imagem' = o campo imagem de cada foto.
// Coleção nova com imagem (ex.: pessoas, notícias)? Acrescente uma linha aqui.
const USOS_DA_MIDIA: { colecao: CollectionSlug; campos: string[] }[] = [
  {
    colecao: 'grupos',
    campos: ['logo', 'fotos.imagem', 'coordenacao.foto', 'posGraduacao.foto', 'graduacao.foto'],
  },
  { colecao: 'noticias', campos: ['capa'] },
  { colecao: 'pessoas', campos: ['foto'] },
]

// Sem este hook, apagar uma imagem em uso dá um erro técnico do banco
// (o logo é obrigatório) ou, nas fotos opcionais, some a foto sem aviso.
// Aqui a exclusão é bloqueada e o painel mostra onde a imagem está em uso.
const bloquearSeEmUso: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const usos: string[] = []

  for (const { colecao, campos } of USOS_DA_MIDIA) {
    const { config } = req.payload.collections[colecao]
    // Coleção com rascunho (ex.: notícias) guarda dois lados: a versão
    // publicada e o último rascunho, que pode ter trocado a imagem.
    // Procura nos dois; draft: true faz a busca olhar o último rascunho.
    const lados = config.versions?.drafts ? [false, true] : [false]
    const achados = new Map<number | string, Record<string, unknown>>()

    for (const draft of lados) {
      const { docs } = await req.payload.find({
        collection: colecao,
        // Basta um dos campos ter esta imagem
        where: { or: campos.map((campo) => ({ [campo]: { equals: id } })) },
        draft,
        depth: 0,
        pagination: false,
        req, // mesma transação da exclusão
      })
      // O Map evita listar a mesma notícia duas vezes (publicada e rascunho)
      for (const doc of docs) achados.set(doc.id, { ...doc })
    }

    // O nome que aparece no painel (ex.: nome do grupo); sem ele, o id
    const campoTitulo = config.admin.useAsTitle ?? 'id'
    for (const [docId, valores] of achados) {
      const titulo = valores[campoTitulo]
      usos.push(typeof titulo === 'string' ? titulo : `#${docId}`)
    }
  }

  if (usos.length > 0) {
    throw new APIError(
      `Esta imagem está em uso em: ${usos.join(', ')}. Troque a imagem lá antes de apagar.`,
      400,
      null,
      true, // true = a mensagem aparece para quem está no painel
    )
  }
}

// Admin mexe em qualquer arquivo. O editor, só nos que ele mesmo enviou
// (assim ninguém apaga o logo de outro grupo).
const adminOuQuemEnviou: Access = ({ req: { user } }) => {
  if (ehAdmin(user)) return true
  if (user) return { enviadoPor: { equals: user.id } }
  return false
}

export const Midia: CollectionConfig = {
  slug: 'midia',
  admin: {
    // No painel, o editor só vê na lista as imagens que ele enviou.
    // (Isso não muda o "read": o site continua mostrando todas as imagens.)
    baseFilter: ({ req: { user } }) =>
      ehAdmin(user) ? null : { enviadoPor: { equals: user?.id } },
  },
  access: {
    // O site é público: qualquer visitante vê as imagens
    read: () => true,
    // Editores enviam o logo e as fotos dos seus grupos
    create: ({ req: { user } }) => estaLogado(user),
    update: adminOuQuemEnviou,
    delete: adminOuQuemEnviou,
  },
  upload: {
    // Só imagens. O Payload confere o tipo real do arquivo, não só a extensão.
    mimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'],
  },
  hooks: {
    // Trocar o arquivo ou o alt de uma imagem atualiza todas as páginas
    // cuja busca usa a etiqueta 'midia' (ex.: cacheTag('grupos', 'midia'))
    afterChange: [renovarAoSalvar('midia')],
    afterDelete: [renovarAoApagar('midia')],
    beforeDelete: [bloquearSeEmUso],
    beforeChange: [
      ({ req, data, operation, originalDoc }) => {
        // SVG pode conter código JavaScript; por isso só o admin envia SVG
        const arquivo = req.file
        const ehSvg =
          arquivo &&
          (arquivo.mimetype === 'image/svg+xml' || arquivo.name.toLowerCase().endsWith('.svg'))

        if (ehSvg && !ehAdmin(req.user)) {
          throw new APIError(
            'Só administradores podem enviar SVG. Envie a imagem em PNG, JPG ou WebP.',
            403,
            null,
            true,
          )
        }

        // Quem enviou é sempre quem está logado na criação, e nunca muda depois.
        // Isso ignora qualquer valor de enviadoPor que venha na requisição.
        if (operation === 'create') {
          data.enviadoPor = req.user?.id
        } else {
          data.enviadoPor = originalDoc?.enviadoPor
        }

        return data
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'enviadoPor',
      type: 'relationship',
      relationTo: 'usuarios',
      label: 'Enviado por',
      // Preenchido sozinho (beforeChange). Fica fora do formulário,
      // mas continua disponível como coluna na lista do painel.
      admin: { components: { Field: false } },
    },
  ],
}
