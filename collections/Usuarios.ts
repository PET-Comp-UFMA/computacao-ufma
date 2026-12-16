import type { Access, CollectionConfig } from 'payload'
import { campoSoAdmin, ehAdmin, soAdmin } from './acesso'

// Admin vê e edita todos os usuários. Os outros, só a própria conta
// (para trocar a senha, por exemplo). Quem não está logado, nenhuma.
const adminOuEleMesmo: Access = ({ req: { user } }) => {
  if (ehAdmin(user)) return true
  if (user) return { id: { equals: user.id } }
  return false
}

// Ver o campo todos podem (o editor vê o próprio papel); mudar, só o admin.
// Sem isso, um editor abriria o próprio perfil e se promoveria a admin.
const mudarSoAdmin = {
  create: campoSoAdmin,
  update: campoSoAdmin,
}

export const Usuarios: CollectionConfig = {
  slug: 'usuarios',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: adminOuEleMesmo,
    update: adminOuEleMesmo,
    create: soAdmin,
    delete: soAdmin,
  },
  hooks: {
    beforeChange: [
      // Num banco vazio, a tela "Create First User" cria a primeira conta.
      // Sem este hook ela nasceria "editor" (o valor padrão) e ninguém
      // conseguiria virar admin pelo painel. Por isso a primeira conta
      // criada vira admin; as próximas seguem as regras normais.
      async ({ req, data, operation }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'usuarios', req })
          if (totalDocs === 0) {
            data.papel = 'admin'
          }
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'papel',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Administrador', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: mudarSoAdmin,
    },
    {
      name: 'grupos',
      type: 'relationship',
      relationTo: 'grupos',
      hasMany: true,
      label: 'Grupos que edita',
      admin: {
        condition: (data) => data?.papel === 'editor',
      },
      access: mudarSoAdmin,
    },
  ],
}
