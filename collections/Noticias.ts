import { lexicalEditor } from '@payloadcms/richtext-lexical'
import {
  APIError,
  type Access,
  type CollectionBeforeChangeHook,
  type CollectionBeforeOperationHook,
  type CollectionConfig,
  type FieldHook,
  type Where,
} from 'payload'
import { richText, type RichTextFieldValidation } from 'payload/shared'
import { ehAdmin } from './acesso'
import { renovarAoApagar, renovarAoSalvar } from './revalidar'

// Palavrinhas que não ajudam a reconhecer a notícia pela URL (já sem acento)
const PALAVRINHAS = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'uns', 'umas',
  'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas',
  'ao', 'aos', 'e', 'ou', 'que', 'se', 'com', 'por', 'pelo', 'pela',
  'pelos', 'pelas', 'para', 'pra', 'sobre', 'entre',
])
const MAX_PALAVRAS = 6

// "Feira de Profissões da UFMA recebe grande público externo..."
//   ->  "feira-profissoes-ufma-recebe-grande-publico"
const paraSlug = (texto: string) => {
  const palavras = texto
    .normalize('NFD') // separa a letra do acento: "ã" vira "a" + "~"
    .replace(/[\u0300-\u036f]/g, '') // apaga os acentos soltos
    .toLowerCase()
    .split(/[^a-z0-9]+/) // quebra em palavras; pontuação e espaço somem
    .filter(Boolean)

  const importantes = palavras.filter((palavra) => !PALAVRINHAS.has(palavra))
  // Título só de palavrinhas (raro): usa as palavras como vieram
  return (importantes.length > 0 ? importantes : palavras).slice(0, MAX_PALAVRAS).join('-')
}

// Gera o slug a partir do título. Ele acompanha o título enquanto a notícia
// nunca foi publicada; depois da primeira publicação fica fixo para sempre
// (mesmo se ela for despublicada), porque mudar a URL quebraria os links
// já compartilhados.
const gerarSlug: FieldHook = async ({ data, originalDoc, req, value }) => {
  if (originalDoc?.id) {
    // A tabela principal guarda a versão publicada (se houver). O originalDoc
    // pode ser um rascunho mais novo, por isso a consulta aqui.
    const atual = await req.payload.findByID({
      collection: 'noticias',
      id: originalDoc.id,
      depth: 0,
      req,
    })
    // Publicada agora, ou alguma vez no passado (o histórico guarda isso)
    const { totalDocs: publicacoes } = await req.payload.countVersions({
      collection: 'noticias',
      where: {
        and: [{ parent: { equals: originalDoc.id } }, { 'version._status': { equals: 'published' } }],
      },
      req,
    })
    if (atual._status === 'published' || publicacoes > 0) return atual.slug
  }

  const titulo = data?.titulo ?? originalDoc?.titulo
  if (typeof titulo !== 'string' || !titulo.trim()) return value

  // Se já existir uma notícia com este slug, tenta -2, -3...
  const base = paraSlug(titulo) || 'noticia'
  let candidato = base
  for (let n = 2; ; n++) {
    const { totalDocs } = await req.payload.count({
      collection: 'noticias',
      where: originalDoc?.id
        ? { and: [{ slug: { equals: candidato } }, { id: { not_equals: originalDoc.id } }] }
        : { slug: { equals: candidato } },
      req,
    })
    if (totalDocs === 0) return candidato
    candidato = `${base}-${n}`
  }
}

// Notícia nunca tem lista de checkbox. Esconder o botão do editor não basta:
// ela ainda pode chegar colando texto de outro editor ou pela API.
// Esta função procura, em qualquer nível da árvore do texto, uma lista do tipo 'check'.
type NoEditor = { [chave: string]: unknown; listType?: unknown; children?: NoEditor[] }
const temCheckbox = (no: NoEditor): boolean =>
  no.listType === 'check' || (no.children ?? []).some(temCheckbox)

// Recusa checkbox; o resto passa para a validação padrão do texto rico
const validarConteudo: RichTextFieldValidation = (valor, args) => {
  const raiz = (valor as { root?: NoEditor } | null | undefined)?.root
  if (raiz && temCheckbox(raiz)) {
    return 'Notícias não podem ter lista de checkbox. Use uma lista com marcadores.'
  }
  return richText(valor, args)
}

// O fluxo: o editor escreve e salva rascunhos; só o admin publica (aprova).
const PUBLICADA: Where = { _status: { equals: 'published' } }
const RASCUNHO: Where = { _status: { equals: 'draft' } }

// Admin vê tudo. Editor vê as publicadas e os próprios rascunhos.
// Visitante vê só as publicadas. Protege a API pública (/api/noticias);
// as buscas do site filtram de novo, porque o payload.find no servidor ignora esta regra.
const lerNoticias: Access = ({ req: { user } }) => {
  if (ehAdmin(user)) return true
  if (user) return { or: [PUBLICADA, { autor: { equals: user.id } }] }
  return PUBLICADA
}

// O histórico de versões (onde ficam os rascunhos). Sem esta regra,
// qualquer pessoa logada leria os rascunhos dos outros.
const lerVersoes: Access = ({ req: { user } }) => {
  if (ehAdmin(user)) return true
  if (user) return { 'version.autor': { equals: user.id } }
  return false
}

// Qualquer pessoa logada cria, mas só o admin já cria publicando
const criarNoticia: Access = ({ req: { user }, data }) =>
  ehAdmin(user) || (Boolean(user) && data?._status !== 'published')

// Editor só mexe nas próprias e nunca publica. O painel chama esta regra
// "fingindo" publicar para decidir se mostra o botão Publicar: para o
// editor ela nega, então o botão some (e o servidor também bloqueia).
const editarNoticia: Access = ({ req: { user }, data }) => {
  if (ehAdmin(user)) return true
  if (!user || data?._status === 'published') return false
  return { autor: { equals: user.id } }
}

// Editor só apaga as próprias que nunca foram publicadas
const apagarNoticia: Access = ({ req: { user } }) => {
  if (ehAdmin(user)) return true
  if (!user) return false
  return { and: [{ autor: { equals: user.id } }, RASCUNHO] }
}

// A regra editarNoticia só enxerga os dados enviados. Um salvamento "normal"
// (fora do modo rascunho) grava direto na versão publicada, mesmo sem mandar
// _status: o editor mudaria o texto no site, ou tiraria a notícia do ar,
// sem passar pelo admin. Este hook roda antes de tudo e só deixa quem não é
// admin salvar como rascunho (o botão "Salvar rascunho" do painel já faz isso).
const editorSoSalvaRascunho: CollectionBeforeOperationHook = ({ args, operation, req }) => {
  if (
    (operation === 'update' || operation === 'updateByID' || operation === 'restoreVersion') &&
    req.user && // sem usuário = código do próprio servidor; a regra de acesso cuida da API
    !ehAdmin(req.user) &&
    !args.draft
  ) {
    throw new APIError('Só o admin publica ou despublica. Use "Salvar rascunho".', 403, null, true)
  }
  return args
}

const preencherAutorEStatus: CollectionBeforeChangeHook = ({ req, data, operation, originalDoc }) => {
  // O autor é quem criou, e nunca muda depois (nem quando o admin edita).
  // Isso ignora qualquer valor de autor que venha na requisição.
  data.autor = operation === 'create' ? req.user?.id : originalDoc?.autor

  // Publicou = aprovou: a notícia sai da fila de revisão
  if (data._status === 'published') data.prontaParaRevisao = false

  return data
}

export const Noticias: CollectionConfig = {
  slug: 'noticias',
  labels: { singular: 'Notícia', plural: 'Notícias' },
  // A mais nova primeiro, na lista do painel e quando a busca não pedir outra ordem
  defaultSort: '-data',
  admin: {
    useAsTitle: 'titulo',
    // O admin acha o que aprovar pela coluna "Pronta para revisão"
    defaultColumns: ['titulo', 'autor', 'prontaParaRevisao', '_status', 'data'],
  },
  // Liga o rascunho: o painel ganha "Salvar rascunho" e "Publicar", e cada
  // notícia ganha o campo automático _status ('draft' ou 'published')
  versions: { drafts: true },
  access: {
    read: lerNoticias,
    readVersions: lerVersoes,
    create: criarNoticia,
    update: editarNoticia,
    delete: apagarNoticia,
  },
  hooks: {
    beforeOperation: [editorSoSalvaRascunho],
    beforeChange: [preencherAutorEStatus],
    // Salvar, publicar ou apagar renova as páginas que usam cacheTag('noticias')
    afterChange: [renovarAoSalvar('noticias')],
    afterDelete: [renovarAoApagar('noticias')],
  },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      required: true,
      label: 'Título',
    },
    {
      // Gerado sozinho a partir do título (hook gerarSlug). Fica fora do
      // formulário; na lista do painel dá para mostrar como coluna.
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      label: 'Endereço na URL (slug)',
      hooks: { beforeValidate: [gerarSlug] },
      admin: { components: { Field: false } },
    },
    {
      name: 'resumo',
      type: 'textarea',
      required: true,
      label: 'Resumo (aparece na lista e abaixo do título)',
    },
    {
      name: 'data',
      type: 'date',
      required: true,
      label: 'Data da notícia',
      defaultValue: () => new Date().toISOString(),
      admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } },
    },
    {
      name: 'capa',
      type: 'upload',
      relationTo: 'midia',
      required: true,
      label: 'Imagem de capa',
    },
    {
      // Texto rico (editor Lexical, configurado no payload.config.ts).
      // No banco vira uma "árvore" de parágrafos, não um texto simples.
      name: 'conteudo',
      type: 'richText',
      required: true,
      label: 'Texto da notícia',
      validate: validarConteudo,
      // Todos os recursos padrão do editor, menos a lista de checkbox:
      // numa notícia ela não faz sentido (o leitor não marca nada)
      editor: lexicalEditor({
        features: ({ defaultFeatures }) =>
          defaultFeatures.filter((recurso) => recurso.key !== 'checklist'),
      }),
    },
    {
      // O editor marca quando terminar de escrever; o admin vê na lista
      name: 'prontaParaRevisao',
      type: 'checkbox',
      label: 'Pronta para revisão',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Marque quando terminar. O admin revisa e publica.',
      },
    },
    {
      // Preenchido sozinho (hook preencherAutorEStatus). Fica fora do
      // formulário, mas continua como coluna na lista do painel.
      name: 'autor',
      type: 'relationship',
      relationTo: 'usuarios',
      label: 'Autor',
      admin: { components: { Field: false } },
    },
  ],
}
