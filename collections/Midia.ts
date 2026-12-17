import { APIError, type Access, type CollectionConfig } from 'payload'
import { ehAdmin, estaLogado } from './acesso'
import { renovarAoApagar, renovarAoSalvar } from './revalidar'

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
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
}
