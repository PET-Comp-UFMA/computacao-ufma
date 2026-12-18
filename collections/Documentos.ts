import type { CollectionConfig } from 'payload'
import { estaLogado, ehAdmin } from './acesso'
import { SECOES_DOCUMENTOS } from './secoesDocumentos'

export const Documentos: CollectionConfig = {
    slug: 'documentos',
    labels: { singular: 'Documento', plural: 'Documentos' },
    admin: {
        useAsTitle: 'titulo',
        defaultColumns: ['titulo', 'secao', 'filename', 'createdAt'],
    },
    access: {
        read: () => true,
        create: ({ req: { user } }) => estaLogado(user),
        update: ({ req: { user } }) => estaLogado(user),
        delete: ({ req: { user } }) => ehAdmin(user),
    },
    upload: {
        mimeTypes: ['application/pdf'],
    },
    fields: [
        {
            name: 'titulo',
            label: 'Título de exibição',
            required: true,
            type: 'text',
        },
        {
            name: 'secao',
            label: 'Seção',
            type: 'select',
            required: true,
            options: SECOES_DOCUMENTOS.map(({ id, titulo }) => ({ label: titulo, value: id })),
        },
        {
            name: 'cursos',
            label: 'Cursos',
            type: 'relationship',
            relationTo: 'cursos',
            hasMany: true,
            required: true,
        },
    ],
}