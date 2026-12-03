import type { Grupo, RotulosGrupo } from '@/components/ui/grupo'

export type GrupoExtensao = Grupo & {
  tipo: 'liga' | 'oportunidade'
  categoria: string
  rotulos: RotulosGrupo
}

const rotulosLiga: RotulosGrupo = {
  projetos: 'Atividades', projetoSingular: 'atividade', projetoPlural: 'atividades',
  graduacao: 'Integrantes', convite: 'Quer fazer parte desta liga?',
}

// Nomes, descrições e logos preservados da página de Extensão.
// Cores são escolhas visuais para o gradiente, não cores oficiais dos grupos.
// Equipe, localização, atividades e contato aguardam informações dos responsáveis.
export const gruposExtensao: GrupoExtensao[] = [
  {
    id: 'petcomp', nome: 'PETComp', tipo: 'oportunidade', categoria: 'Programa',
    descricao: 'Programa de Educação Tutorial',
    sobre: 'Desenvolve ações de ensino, pesquisa e extensão, contribuindo para a formação acadêmica no curso.',
    logo: '/logos/petcomp.svg', larguraLogo: 150, alturaLogo: 96, cor: '#BDE2D0',
    rotulos: { coordenacao: 'Tutoria', cargoCoordenacao: 'Tutor', graduacao: 'Integrantes' },
  },
  {
    id: 'lorde', nome: 'LORDE', tipo: 'oportunidade', categoria: 'Associação',
    descricao: 'Associação Atlética Acadêmica',
    sobre: 'Integra os estudantes por meio do esporte, de eventos e ações que fortalecem a vida acadêmica.',
    logo: '/logos/lorde.svg', larguraLogo: 150, alturaLogo: 96, cor: '#F7CB90',
    rotulos: {
      coordenacao: 'Diretoria', cargoCoordenacao: 'Diretor(a)', graduacao: 'Integrantes',
      projetos: 'Atividades', projetoSingular: 'atividade', projetoPlural: 'atividades',
      convite: 'Quer fazer parte da LORDE?',
    },
  },
  {
    id: 'dacomp', nome: 'DAComp', tipo: 'oportunidade', categoria: 'Associação',
    descricao: 'Diretório Acadêmico de Computação',
    sobre: 'Representa o corpo discente, defende os interesses dos estudantes e promove iniciativas no curso.',
    logo: '/logos/dacomp.svg', larguraLogo: 150, alturaLogo: 96, cor: '#ABD6DE',
    rotulos: { coordenacao: 'Diretoria', cargoCoordenacao: 'Diretor(a)', graduacao: 'Integrantes' },
  },
  {
    id: 'ladsis', nome: 'LADSIS', tipo: 'liga', categoria: 'Desenvolvimento Web',
    descricao: 'Liga Acadêmica de Desenvolvimento de Sistemas',
    logo: '/logos/ladsisC.png', larguraLogo: 100, alturaLogo: 100, cor: '#ABF3FF',
    rotulos: rotulosLiga,
  },
  {
    id: 'laseg', nome: 'LASEG', tipo: 'liga', categoria: 'Cibersegurança',
    descricao: 'Liga Acadêmica de Cibersegurança',
    logo: '/logos/lasegC.png', larguraLogo: 100, alturaLogo: 100, cor: '#D2C0DA',
    rotulos: rotulosLiga,
  },
  {
    id: 'lajd', nome: 'LAJD', tipo: 'liga', categoria: 'Desenvolvimento de Jogos',
    descricao: 'Liga Acadêmica de Jogos Digitais',
    logo: '/logos/lajdC.png', larguraLogo: 100, alturaLogo: 100, cor: '#B8DB87',
    rotulos: rotulosLiga,
  },
  {
    id: 'lacro', nome: 'LACRO', tipo: 'liga', categoria: 'Robótica',
    descricao: 'Liga Acadêmica de Robótica',
    logo: '/logos/lacro.png', larguraLogo: 100, alturaLogo: 100, cor: '#D28B8B',
    rotulos: rotulosLiga,
  },
]

export const ligas = gruposExtensao.filter(grupo => grupo.tipo === 'liga')
export const oportunidades = gruposExtensao.filter(grupo => grupo.tipo === 'oportunidade')
