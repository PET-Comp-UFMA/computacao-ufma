import type { CollectionConfig } from 'payload'
import { estaLogado, ehAdmin } from './acesso'

export const Documentos : CollectionConfig = {
    slug: 'documentos',
    labels: {singular: 'Documento', plural: 'Documentos'},
    admin: {
        useAsTitle: 'titulo',
        defaultColumns: ['titulo', 'filename', 'createdAt']
    },
    access: {
        read: () => true,
        create: ({ req: { user } }) => estaLogado(user),
        update: ({ req: { user } }) => estaLogado(user),
        delete: ({ req: { user } }) => ehAdmin(user)
    },
    upload: {
        mimeTypes: ['application/pdf'],
    },
    fields: [
        {
            name: 'titulo',
            label: 'Título de exibição',
            required: true,
            type: 'text'
        },
        {
            name: 'cursos',
            label: 'Cursos',
            type: 'relationship',
            relationTo: 'cursos',
            hasMany: true,
            required: true
        }
    ]
}