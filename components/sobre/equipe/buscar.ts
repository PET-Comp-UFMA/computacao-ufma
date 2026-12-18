import type { ComponentProps } from 'react'
import { cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Midia, Pessoa } from '@/payload-types'
import type { Card } from '@/components/sobre/equipe/Card'
import { paraLink } from '@/components/ui/paraLink'

// As props do Card, menos o "tema" (que é visual e a página decide)
export type DocenteCard = Omit<ComponentProps<typeof Card>, 'tema'>

// A foto pode chegar do banco como objeto inteiro ou só como número (id).
// Aqui ela vira o objeto, ou null se não tiver vindo.
const comoMidia = (valor: number | Midia | null | undefined): Midia | null =>
  typeof valor === 'object' && valor !== null ? valor : null

// "Traduz" uma pessoa do banco para as props do Card
const paraCard = (pessoa: Pessoa): DocenteCard => ({
  nome: pessoa.nome,
  imagem: comoMidia(pessoa.foto)?.url ?? '',
  coordenacao: pessoa.cargo,
  atividade: pessoa.atividade,
  // Aceita o link com ou sem https://; vazio continua vazio e o ícone some
  linkedin: pessoa.linkedin ? paraLink(pessoa.linkedin) : '',
  lattes: pessoa.lattes ? paraLink(pessoa.lattes) : '',
  email: pessoa.email ?? '',
  descricao: pessoa.descricao,
  formacao: pessoa.formacao,
  areasInteresse: (pessoa.areasInteresse ?? []).map((item) => item.area),
})

export async function buscarEquipe() {
  'use cache'
  // Renova quando uma pessoa ou uma imagem muda no painel
  cacheTag('pessoas', 'midia')

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pessoas',
    sort: ['ordem', 'nome'], // primeiro pela ordem; empate, pelo nome
    depth: 1, // traz a foto inteira (url, alt), não só o id
    pagination: false, // todas as pessoas, sem dividir em páginas
  })

  // Uma consulta só, separada em três listas
  return {
    coordenacao: docs.filter((pessoa) => pessoa.naCoordenacao).map(paraCard),
    ativos: docs.filter((pessoa) => pessoa.situacao === 'ativo').map(paraCard),
    aposentados: docs
      .filter((pessoa) => pessoa.situacao === 'aposentado')
      .map(paraCard),
  }
}