import type { Access, FieldAccess } from 'payload'
import type { Usuario } from '@/payload-types'

// Funções reaproveitadas pelas regras de acesso das coleções.
// Recebem só o usuário logado, que é null quando ninguém está logado.
type UsuarioLogado = Usuario | null | undefined

export const estaLogado = (user: UsuarioLogado): boolean => Boolean(user)

export const ehAdmin = (user: UsuarioLogado): boolean => user?.papel === 'admin'

// Ids dos grupos que o usuário edita, ex.: [1, 3].
// Cada item da relação pode chegar só como o id (número) ou como o grupo
// inteiro (objeto), dependendo da profundidade (depth) da busca.
export const gruposDo = (user: UsuarioLogado): number[] =>
  (user?.grupos ?? []).map((grupo) => (typeof grupo === 'number' ? grupo : grupo.id))

// Regras prontas, usadas por mais de uma coleção:

// Para coleções: só o admin (criar, apagar...)
export const soAdmin: Access = ({ req: { user } }) => ehAdmin(user)

// Para campos: regras de campo só aceitam true/false (não aceitam filtro)
export const campoSoAdmin: FieldAccess = ({ req: { user } }) => ehAdmin(user)
