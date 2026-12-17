import { cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Grupo } from '@/components/ui/grupo'
import { paraPaginaGrupo } from '@/components/ui/grupoDoBanco'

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
  return grupo ? paraPaginaGrupo(grupo) : null
}
