import type { Access, CollectionConfig, Field, FilterOptions, Where } from 'payload'
import { text, type TextFieldValidation } from 'payload/shared'
import { campoSoAdmin, ehAdmin, gruposDo, soAdmin } from './acesso'
import { renovarGruposAoApagar, renovarGruposAoSalvar } from './revalidar'

// Admin edita qualquer grupo. O editor, só os grupos ligados a ele
// (o filtro faz os outros grupos "não existirem" para ele).
const adminOuSeusGrupos: Access = ({ req: { user } }) => {
  if (ehAdmin(user)) return true
  if (user) return { id: { in: gruposDo(user) } }
  return false
}

// Cria uma validação que confere o formato do texto com uma regex.
// Campo vazio passa direto para a validação padrão (text), que cuida do "obrigatório".
const validarFormato = (regex: RegExp, mensagem: string): TextFieldValidation =>
  (value, args) => {
    if (value && !regex.test(value)) {
      return mensagem
    }
    return text(value, args)
  }

// #RRGGBB, com letras maiúsculas ou minúsculas (o "i" no fim), ex.: #B8DB87 ou #b8db87
const REGEX_COR = /^#[0-9A-F]{6}$/i

// minúsculas e números, separados por hífen simples, ex.: viplab, lab-telemidia
const REGEX_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

// "Bloco X - Sala X", onde X são letras e/ou números, ex.: Bloco 1 - Sala 201
const REGEX_LOCAL = /^Bloco [0-9A-Za-z]+ - Sala [0-9A-Za-z]+$/

// petcompufma.org/mapa-ccet?id=<algo>, com ou sem https://
const REGEX_LINK_MAPA = /^(https:\/\/)?petcompufma\.org\/mapa-ccet\?id=[^\s&]+$/

// Currículo Lattes: lattes.cnpq.br/ + 16 números, com ou sem http(s)://
const REGEX_LATTES = /^(https?:\/\/)?lattes\.cnpq\.br\/\d{16}$/

// Filtro dos campos de imagem: o editor escolhe só entre as imagens que ele enviou.
// A imagem que o campo já tem continua valendo, mesmo que outra pessoa tenha
// enviado; senão ele nem conseguiria salvar o grupo.
// "campo" é o nome do campo de imagem. siblingData são os campos "vizinhos":
// no logo, é o grupo inteiro; numa foto, é só aquele item da lista.
const soImagensDoEditor = (campo: string): FilterOptions =>
  ({ user, siblingData }) => {
    if (user?.papel === 'admin') return true
    const valor = (siblingData as Record<string, unknown> | undefined)?.[campo]
    // Às vezes a imagem vem só como id, às vezes como o objeto inteiro
    const imagemAtual =
      typeof valor === 'object' && valor !== null ? (valor as { id: number }).id : valor
    const filtros: Where[] = [{ enviadoPor: { equals: user?.id } }]
    if (imagemAtual) filtros.push({ id: { equals: imagemAtual } })
    return { or: filtros }
  }

// Campos comuns às pessoas das listas de membros (pós e graduação)
const nomeEFoto: Field[] = [
  { name: 'nome', type: 'text', required: true, label: 'Nome' },
  {
    name: 'foto',
    type: 'upload',
    relationTo: 'midia',
    label: 'Foto (opcional)',
    filterOptions: soImagensDoEditor('foto'),
  },
]

// Laboratórios, ligas, PET, DA, LORDE...: todos são "grupos", separados pelo campo tipo
export const Grupos: CollectionConfig = {
  slug: 'grupos',
  // Ordem alfabética pela sigla, na lista do painel e quando a busca não pedir outra
  defaultSort: 'nome',
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'tipo', 'slug'],
    // No painel, o editor só vê na lista os grupos de que faz parte.
    // (Isso não muda o "read": o site continua mostrando todos os grupos.)
    baseFilter: ({ req: { user } }) =>
      ehAdmin(user) ? null : { id: { in: gruposDo(user) } },
  },
  access: {
    // O site é público: qualquer visitante vê os grupos
    read: () => true,
    // Criar e apagar grupos é decisão da coordenação
    create: soAdmin,
    delete: soAdmin,
    update: adminOuSeusGrupos,
  },
  hooks: {
    // Quando um grupo muda, as páginas do site que mostram grupos se atualizam
    afterChange: [renovarGruposAoSalvar],
    afterDelete: [renovarGruposAoApagar],
  },
  fields: [
    {
      name: 'tipo',
      type: 'select',
      required: true,
      label: 'Tipo',
      // Um editor não transforma o lab dele em liga, por exemplo
      access: { update: campoSoAdmin },
      options: [
        { label: 'Laboratório', value: 'laboratorio' },
        { label: 'Liga acadêmica', value: 'liga' },
        { label: 'Programa (ex.: PET)', value: 'programa' },
        { label: 'Associação (ex.: DA, Atlética)', value: 'associacao' },
      ],
    },
    {
      // Só as ligas têm categoria (ex.: Desenvolvimento Web, Cibersegurança)
      name: 'categoria',
      type: 'text',
      label: 'Categoria (ex.: Desenvolvimento Web)',
      admin: {
        condition: (data) => data?.tipo === 'liga',
      },
    },
    {
      // A sigla é o "nome" usado no título da página, no card e na aba do navegador
      name: 'nome',
      type: 'text',
      required: true,
      label: 'Sigla (ex.: PETComp)',
    },
    {
      name: 'nomeCompleto',
      type: 'text',
      required: true,
      label: 'Nome completo (ex.: PET Computação)',
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      required: true,
      label: 'Endereço na URL (slug)',
      // Mudar o slug quebra todos os links antigos para a página do grupo
      access: { update: campoSoAdmin },
      validate: validarFormato(
        REGEX_SLUG,
        'Use só letras minúsculas, números e hífen, sem espaços nem acentos. Ex.: petcomp',
      ),
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'midia',
      required: true,
      label: 'Logo',
      filterOptions: soImagensDoEditor('logo'),
    },

    {
      name: 'cor',
      type: 'text',
      required: true,
      label: 'Cor (ex.: #B8DB87)',
      validate: validarFormato(
        REGEX_COR,
        'Use o formato #RRGGBB. Ex.: #B8DB87',
      ),
      hooks: {
        // Aceita minúsculas, mas guarda sempre em maiúsculas:
        // assim #b8db87 e #B8DB87 viram o mesmo valor no banco.
        beforeValidate: [
          ({ value }) =>
            typeof value === 'string' ? value.trim().toUpperCase() : value,
        ],
      },
    },
    {
      name: 'sobre',
      type: 'textarea',
      required: true,
      label: 'Sobre'
    },
    {
      name: 'local',
      type: 'text',
      required: false,
      label: 'Local (ex.: Bloco 1 - Sala 101)',
      validate: validarFormato(
        REGEX_LOCAL,
        'Use o formato "Bloco X - Sala X". Ex.: Bloco 1 - Sala 201',
      ),
    },
    {
      name: 'linkMapa',
      type: 'text',
      required: false,
      label: 'Link no Mapa CCET',
      validate: validarFormato(
        REGEX_LINK_MAPA,
        'Use um link do mapa do CCET. Ex.: https://petcompufma.org/mapa-ccet?id=12',
      ),
      hooks: {
        // Sem o https://, o navegador trataria o link como um caminho dentro do
        // próprio site. Por isso ele é acrescentado antes de validar e salvar.
        beforeValidate: [
          ({ value }) =>
            typeof value === 'string' && value && !value.startsWith('https://')
              ? `https://${value.trim()}`
              : value,
        ],
      },
    },
    {
      name: 'contato',
      type: 'text',
      required: false,
      label: 'Contato'
    },

    // Listas: cada "array" vira uma tabela no banco (ex.: grupos_projetos),
    // e no painel ganha um botão para adicionar quantos itens quiser.
    {
      name: 'fotos',
      type: 'array',
      label: 'Fotos',
      labels: { singular: 'Foto', plural: 'Fotos' },
      fields: [
        {
          name: 'imagem',
          type: 'upload',
          relationTo: 'midia',
          required: true,
          label: 'Imagem',
          filterOptions: soImagensDoEditor('imagem'),
        },
        // Sem campo de legenda: o texto alternativo (alt) da imagem já serve
        // de legenda no carrossel, assim ninguém escreve a mesma coisa duas vezes.
      ],
    },
    {
      name: 'projetos',
      type: 'array',
      label: 'Projetos',
      labels: { singular: 'Projeto', plural: 'Projetos' },
      fields: [
        { name: 'nome', type: 'text', required: true, label: 'Nome do projeto' },
        {
          name: 'desde',
          type: 'number',
          required: true,
          label: 'Desde (ano, ex.: 2024)',
          min: 1960,
        },
        { name: 'descricao', type: 'textarea', required: true, label: 'Descrição' },
        { name: 'responsavel', type: 'text', required: true, label: 'Responsável' },
      ],
    },
    {
      name: 'coordenacao',
      type: 'array',
      label: 'Coordenação',
      labels: { singular: 'Coordenador(a)', plural: 'Coordenação' },
      fields: [
        ...nomeEFoto,
        { name: 'email', type: 'email', label: 'E-mail (opcional)' },
        {
          name: 'lattes',
          type: 'text',
          label: 'Currículo Lattes (opcional)',
          validate: validarFormato(
            REGEX_LATTES,
            'Use o link do Lattes. Ex.: http://lattes.cnpq.br/1234567890123456',
          ),
        },
      ],
    },
    {
      name: 'posGraduacao',
      type: 'array',
      label: 'Membros da pós-graduação',
      labels: { singular: 'Membro', plural: 'Membros' },
      fields: [
        ...nomeEFoto,
        {
          // Texto livre: são vários programas (PPGCC, PPGEE...)
          name: 'vinculo',
          type: 'text',
          required: true,
          label: 'Vínculo (ex.: Mestrado - PPGCC)',
        },
      ],
    },
    {
      name: 'graduacao',
      type: 'array',
      label: 'Membros da graduação',
      labels: { singular: 'Membro', plural: 'Membros' },
      fields: [
        ...nomeEFoto,
        {
          // Lista fixa: os 4 cursos da coordenação. Assim o texto fica padronizado.
          name: 'curso',
          type: 'select',
          required: true,
          label: 'Curso',
          options: [
            { label: 'Ciência da Computação', value: 'cc' },
            { label: 'Inteligência Artificial', value: 'ia' },
            { label: 'ABI', value: 'abi' },
            { label: 'Licenciatura em Computação', value: 'licenciatura' },
          ],
        },
      ],
    },
  ],
}
