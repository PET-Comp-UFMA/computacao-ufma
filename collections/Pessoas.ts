import type { CollectionConfig } from 'payload'
import { soAdmin } from './acesso'
import { renovarAoApagar, renovarAoSalvar } from './revalidar'

export const Pessoas: CollectionConfig = {
  // Nome interno da coleção: vira o nome da tabela e aparece na URL do painel
  slug: 'pessoas',
  // Ordem padrão na lista do painel
  defaultSort: 'ordem',
  admin: {
    // Qual campo aparece como "título" de cada pessoa no painel
    useAsTitle: 'nome',
    // Colunas mostradas na lista do painel
    defaultColumns: ['nome', 'cargo', 'situacao', 'naCoordenacao'],
  },
  access: {
    // O site é público: qualquer visitante pode ler
    read: () => true,
    // Só o admin cria, edita e apaga
    create: soAdmin,
    update: soAdmin,
    delete: soAdmin,
  },
  hooks: {
    // Quando alguém salva ou apaga, as páginas com a etiqueta 'pessoas' se atualizam
    afterChange: [renovarAoSalvar('pessoas')],
    afterDelete: [renovarAoApagar('pessoas')],
  },
  fields: [
    {
      name: 'nome',
      type: 'text',
      required: true,
      label: 'Nome (ex.: Prof. Dr. Fulano de Tal)',
    },
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'midia',
      required: true,
      label: 'Foto',
    },
    {
      name: 'cargo',
      type: 'text',
      required: true,
      label: 'Cargo (ex.: Coordenador, Tutor, Docente)',
    },
    {
      name: 'atividade',
      type: 'text',
      required: true,
      label: 'Curso ou atividade (ex.: Ciência da Computação, PETComp)',
    },
    {
      name: 'situacao',
      type: 'select',
      required: true,
      defaultValue: 'ativo',
      label: 'Situação',
      options: [
        { label: 'Ativo', value: 'ativo' },
        { label: 'Aposentado', value: 'aposentado' },
      ],
    },
    {
      name: 'naCoordenacao',
      type: 'checkbox',
      defaultValue: false,
      label: 'Aparece na seção Coordenação',
    },
    {
      name: 'ordem',
      type: 'number',
      defaultValue: 100,
      label: 'Ordem na página (número menor aparece primeiro)',
    },
    { name: 'email', type: 'email', label: 'E-mail (opcional)' },
    { name: 'lattes', type: 'text', label: 'Link do Lattes (opcional)' },
    { name: 'linkedin', type: 'text', label: 'Link do LinkedIn (opcional)' },
    { name: 'formacao', type: 'textarea', required: true, label: 'Formação' },
    { name: 'descricao', type: 'textarea', required: true, label: 'Descrição' },
    {
      // Uma lista: no painel aparece um botão "Adicionar Área"
      name: 'areasInteresse',
      type: 'array',
      label: 'Áreas de interesse',
      labels: { singular: 'Área', plural: 'Áreas' },
      fields: [{ name: 'area', type: 'text', required: true, label: 'Área' }],
    },
  ],
}