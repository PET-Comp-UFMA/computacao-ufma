import { cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Midia } from '@/payload-types'
import type { Grupo } from '@/components/ui/grupo'

// Só o que o card precisa. Assim o LabCard não depende do formato
// interno do Payload (ex.: logo que pode chegar como número ou objeto).
export type LaboratorioCard = {
  id: number
  slug: string
  nome: string
  nomeCompleto: string
  cor: string
  logo: {
    url: string
    alt: string
    largura: number
    altura: number
  } | null
}

// Busca os laboratórios no banco, em ordem alfabética pela sigla.
// 'use cache' guarda o resultado; cacheTag marca esse resultado para ser
// renovado quando um grupo ou uma imagem for salvo ou apagado no painel.
export async function buscarLaboratorios(): Promise<LaboratorioCard[]> {
  'use cache'
  cacheTag('grupos', 'midia') // renova quando um grupo ou uma imagem muda

  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'grupos',
    where: { tipo: { equals: 'laboratorio' } },
    sort: 'nome',
    depth: 1, // traz o logo inteiro (url, alt, tamanho), não só o id
    pagination: false, // todos os laboratórios, sem dividir em páginas
  })

  return docs.map((grupo) => {
    const logo = typeof grupo.logo === 'object' ? grupo.logo : null

    return {
      id: grupo.id,
      slug: grupo.slug,
      nome: grupo.nome,
      nomeCompleto: grupo.nomeCompleto,
      cor: grupo.cor,
      logo: logo?.url
        ? {
            url: logo.url,
            alt: logo.alt,
            largura: logo.width ?? 140,
            altura: logo.height ?? 140,
          }
        : null,
    }
  })
}

// Imagem vinda do banco: com depth: 1 chega o objeto inteiro, mas pode chegar
// só o id (número) ou nada. Aqui ela vira o objeto ou null, para facilitar.
const comoMidia = (valor: number | Midia | null | undefined): Midia | null =>
  typeof valor === 'object' && valor !== null ? valor : null

// O banco guarda o curso como código ('cc'); a página mostra a sigla.
const SIGLAS_CURSOS = {
  cc: 'CC',
  ia: 'IA',
  abi: 'ABI',
  licenciatura: 'Licenciatura',
} as const

// Busca um laboratório pelo slug, já no formato que o PaginaGrupo espera.
// Devolve null quando não existe; quem chama decide o que fazer (ex.: 404).
// Usa a mesma etiqueta 'grupos': os hooks que já existem renovam esta página também.
export async function buscarLaboratorio(slug: string): Promise<Grupo | null> {
  'use cache'
  cacheTag('grupos', 'midia') // renova quando um grupo ou uma imagem muda

  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'grupos',
    where: {
      slug: { equals: slug },
      tipo: { equals: 'laboratorio' },
    },
    depth: 1, // traz as imagens inteiras (logo, fotos e fotos das pessoas)
    limit: 1,
  })

  const grupo = docs[0]
  if (!grupo) return null

  const logo = comoMidia(grupo.logo)

  return {
    id: grupo.slug,
    nome: grupo.nome,
    descricao: grupo.nomeCompleto,
    logo: logo?.url ?? '',
    larguraLogo: logo?.width ?? 140,
    alturaLogo: logo?.height ?? 140,
    cor: grupo.cor,
    sobre: grupo.sobre,
    local: grupo.local ?? undefined,
    linkMapa: grupo.linkMapa ?? undefined,
    contato: grupo.contato ?? undefined,

    // Fotos sem arquivo são puladas. O alt da imagem também serve de legenda.
    fotos: (grupo.fotos ?? []).flatMap((item) => {
      const imagem = comoMidia(item.imagem)
      return imagem?.url ? [{ src: imagem.url, legenda: imagem.alt }] : []
    }),

    projetos: (grupo.projetos ?? []).map((projeto) => ({
      nome: projeto.nome,
      desde: projeto.desde,
      descricao: projeto.descricao,
      responsavel: projeto.responsavel,
    })),

    coordenacao: (grupo.coordenacao ?? []).map((pessoa) => ({
      nome: pessoa.nome,
      foto: comoMidia(pessoa.foto)?.url ?? undefined,
      email: pessoa.email ?? undefined,
      lattes: pessoa.lattes ?? undefined,
    })),

    posGraduacao: (grupo.posGraduacao ?? []).map((pessoa) => ({
      nome: pessoa.nome,
      foto: comoMidia(pessoa.foto)?.url ?? undefined,
      vinculo: pessoa.vinculo,
    })),

    graduacao: (grupo.graduacao ?? []).map((pessoa) => ({
      nome: pessoa.nome,
      foto: comoMidia(pessoa.foto)?.url ?? undefined,
      vinculo: `Graduação - ${SIGLAS_CURSOS[pessoa.curso]}`,
    })),
  }
}
