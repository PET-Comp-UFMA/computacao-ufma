import { cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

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
// 'use cache' guarda o resultado; cacheTag('grupos') marca esse resultado
// para ser renovado quando um grupo for salvo ou apagado no painel.
export async function buscarLaboratorios(): Promise<LaboratorioCard[]> {
  'use cache'
  cacheTag('grupos')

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
