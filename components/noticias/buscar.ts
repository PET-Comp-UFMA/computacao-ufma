import { cacheTag } from 'next/cache'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import type { Noticia } from '@/payload-types'
import type { NoticiaProps } from '@/components/noticias/CardNoticia'
import { comoMidia } from '@/components/ui/grupoDoBanco'

// O texto rico é uma árvore: a raiz tem parágrafos ("children"), que têm
// pedaços de texto ("text"). Esta função desce a árvore somando as palavras.
type NoTexto = { [chave: string]: unknown; text?: unknown; children?: NoTexto[] }

const contarPalavras = (no: NoTexto): number =>
  (typeof no.text === 'string' ? no.text.split(/\s+/).filter(Boolean).length : 0) +
  (no.children ?? []).reduce((soma, filho) => soma + contarPalavras(filho), 0)

// Cerca de 200 palavras por minuto; no mínimo 1 minuto
const tempoDeLeitura = (noticia: Noticia) =>
  `${Math.max(1, Math.round(contarPalavras(noticia.conteudo.root) / 200))} min de leitura`

// "Traduz" uma notícia do banco para as props do CardNoticia
const paraCard = (noticia: Noticia): NoticiaProps => ({
  slug: noticia.slug ?? '', // o hook gerarSlug sempre preenche; o ?? só agrada o TypeScript
  titulo: noticia.titulo,
  resumo: noticia.resumo,
  // 2026-10-02T12:00:00.000Z  ->  02/10/2026. O timeZone evita que uma
  // notícia do dia 2 apareça como dia 1 por causa do fuso horário.
  data: new Date(noticia.data).toLocaleDateString('pt-BR', { timeZone: 'America/Fortaleza' }),
  imagemUrl: comoMidia(noticia.capa)?.url ?? '',
  tempoLeitura: tempoDeLeitura(noticia),
})

// Só notícias publicadas. O payload.find no servidor ignora as regras de
// acesso da coleção, então o filtro de rascunho tem que estar aqui também.
const SO_PUBLICADAS: Where = { _status: { equals: 'published' } }

// A lista: todas as publicadas (página /noticias) ou só as mais recentes (home)
export async function buscarNoticias(limite?: number): Promise<NoticiaProps[]> {
  'use cache'
  cacheTag('noticias', 'midia') // renova quando uma notícia ou uma imagem muda

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'noticias',
    where: SO_PUBLICADAS,
    sort: '-data', // o "-" quer dizer do maior para o menor: a mais nova primeiro
    depth: 1, // traz a capa inteira (url, alt), não só o id
    ...(limite ? { limit: limite } : { pagination: false }),
  })

  return docs.map(paraCard)
}

// Uma notícia, com o texto completo, para a página /noticias/[slug].
// Devolve null se não existir ou se for rascunho; quem chama decide (ex.: 404).
export async function buscarNoticia(slug: string) {
  'use cache'
  cacheTag('noticias', 'midia')

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'noticias',
    where: { and: [SO_PUBLICADAS, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })

  const noticia = docs[0]
  if (!noticia) return null

  // O card + o texto completo + a descrição da capa (para o alt da imagem)
  return {
    ...paraCard(noticia),
    conteudo: noticia.conteudo,
    altCapa: comoMidia(noticia.capa)?.alt ?? noticia.titulo,
  }
}
