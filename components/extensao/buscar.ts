import { cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Grupo as GrupoDoBanco } from '@/payload-types'
import type { Grupo, RotulosGrupo } from '@/components/ui/grupo'
import { comoMidia, paraPaginaGrupo } from '@/components/ui/grupoDoBanco'

type Tipo = GrupoDoBanco['tipo']

// Os tipos de grupo que aparecem na página Extensão (laboratório fica de fora)
const TIPOS_EXTENSAO: Tipo[] = ['liga', 'programa', 'associacao']

// Só o que os cards (LigaCard e OportunidadeCard) precisam
export type GrupoExtensaoCard = {
  slug: string
  nome: string
  nomeCompleto: string
  sobre: string
  categoria: string
  logo: string
}

// Ligas mostram a categoria escrita no painel. Programas e associações não têm
// esse campo: o próprio tipo vira a etiqueta do card.
function categoriaDo(grupo: GrupoDoBanco): string {
  if (grupo.tipo === 'programa') return 'Programa'
  if (grupo.tipo === 'associacao') return 'Associação'
  return grupo.categoria ?? ''
}

// Os títulos das seções na página de detalhes mudam conforme o tipo
// (ex.: uma liga tem "Atividades"; o PET tem "Tutoria")
const ROTULOS: Record<Tipo, RotulosGrupo> = {
  laboratorio: {},
  liga: {
    projetos: 'Atividades', projetoSingular: 'atividade', projetoPlural: 'atividades',
    graduacao: 'Integrantes', convite: 'Quer fazer parte desta liga?',
  },
  programa: { coordenacao: 'Tutoria', cargoCoordenacao: 'Tutor', graduacao: 'Integrantes' },
  associacao: { coordenacao: 'Diretoria', cargoCoordenacao: 'Diretor(a)', graduacao: 'Integrantes' },
}

// Busca todos os grupos de extensão e já separa em ligas e oportunidades
export async function buscarGruposExtensao() {
  'use cache'
  cacheTag('grupos', 'midia') // renova quando um grupo ou uma imagem muda

  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'grupos',
    where: { tipo: { in: TIPOS_EXTENSAO } },
    sort: 'nome',
    depth: 1, // traz o logo inteiro, não só o id
    pagination: false,
  })

  const paraCard = (grupo: GrupoDoBanco): GrupoExtensaoCard => ({
    slug: grupo.slug,
    nome: grupo.nome,
    nomeCompleto: grupo.nomeCompleto,
    sobre: grupo.sobre,
    categoria: categoriaDo(grupo),
    logo: comoMidia(grupo.logo)?.url ?? '',
  })

  return {
    ligas: docs.filter((grupo) => grupo.tipo === 'liga').map(paraCard),
    oportunidades: docs.filter((grupo) => grupo.tipo !== 'liga').map(paraCard),
  }
}

// Busca um grupo de extensão pelo slug, no formato do PaginaGrupo + os rótulos.
// Devolve null quando não existe (ou quando o slug é de um laboratório).
export async function buscarGrupoExtensao(
  slug: string,
): Promise<(Grupo & { rotulos: RotulosGrupo }) | null> {
  'use cache'
  cacheTag('grupos', 'midia')

  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'grupos',
    where: {
      slug: { equals: slug },
      tipo: { in: TIPOS_EXTENSAO },
    },
    depth: 1,
    limit: 1,
  })

  const grupo = docs[0]
  if (!grupo) return null

  return { ...paraPaginaGrupo(grupo), rotulos: ROTULOS[grupo.tipo] }
}
