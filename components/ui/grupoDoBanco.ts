import type { Grupo as GrupoDoBanco, Midia } from '@/payload-types'
import type { Grupo } from '@/components/ui/grupo'

// Imagem vinda do banco: com depth: 1 chega o objeto inteiro, mas pode chegar
// só o id (número) ou nada. Aqui ela vira o objeto ou null, para facilitar.
export const comoMidia = (valor: number | Midia | null | undefined): Midia | null =>
  typeof valor === 'object' && valor !== null ? valor : null

// O banco guarda o curso como código ('cc'); a página mostra a sigla.
const SIGLAS_CURSOS = {
  cc: 'CC',
  ia: 'IA',
  abi: 'ABI',
  licenciatura: 'Licenciatura',
} as const

// Traduz um grupo do banco (laboratório, liga, PET...) para o formato
// que o PaginaGrupo espera. Usado pelas páginas de detalhes de grupo.
export function paraPaginaGrupo(grupo: GrupoDoBanco): Grupo {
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
