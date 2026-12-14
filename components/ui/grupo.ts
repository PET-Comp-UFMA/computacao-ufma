export type Foto = {
  src: string
  legenda: string
}

export type Projeto = {
  nome: string
  desde: number
  descricao: string
  responsavel: string
}

export type Coordenador = {
  nome: string
  foto?: string
  email?: string
  lattes?: string
}

export type Membro = {
  nome: string
  foto?: string
  vinculo: string
}

export type RotulosGrupo = {
  projetos?: string
  projetoSingular?: string
  projetoPlural?: string
  coordenacao?: string
  cargoCoordenacao?: string
  posGraduacao?: string
  graduacao?: string
  convite?: string
}

export type Grupo = {
  id: string
  nome: string
  descricao: string
  logo: string
  larguraLogo: number
  alturaLogo: number
  cor: string
  subtitulo?: string
  local?: string
  linkMapa?: string
  sobre?: string
  fotos?: Foto[]
  projetos?: Projeto[]
  coordenacao?: Coordenador[]
  posGraduacao?: Membro[]
  graduacao?: Membro[]
  contato?: string
}
