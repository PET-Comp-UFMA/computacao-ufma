import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

// Como funciona o cache do site com o CMS:
// 1. A função que busca os dados (ex.: buscarLaboratorios) usa 'use cache' e
//    marca o resultado com uma etiqueta: cacheTag('grupos').
// 2. A coleção usa os hooks abaixo com a mesma etiqueta. Quando alguém salva
//    ou apaga no painel, o Next sabe que os dados daquela etiqueta ficaram velhos.
//
// Uso numa coleção nova (ex.: notícias):
//   hooks: {
//     afterChange: [renovarAoSalvar('noticias')],
//     afterDelete: [renovarAoApagar('noticias')],
//   }
// e, na busca: cacheTag('noticias').
//
// Imagens: a coleção Midia renova a etiqueta 'midia'. Uma busca que mostra
// imagens usa as duas etiquetas, ex.: cacheTag('noticias', 'midia').
// Assim ninguém precisa mexer na Midia ao criar uma coleção nova.

// Com 'max', o próximo visitante ainda recebe a versão antiga (rápida)
// enquanto a nova é gerada por trás; o seguinte já vê a nova.
//
// O revalidateTag só funciona dentro do Next (painel, API). Em scripts
// rodados fora dele (ex.: npx payload run) ele lança um erro; nesse caso
// só ignoramos, porque não há cache do site para renovar ali.
const renovar = (etiqueta: string) => {
  try {
    revalidateTag(etiqueta, 'max')
  } catch {
    // fora do Next: nada a fazer
  }
}

// Cada função recebe a etiqueta e devolve o hook pronto para a coleção usar.
export const renovarAoSalvar =
  (etiqueta: string): CollectionAfterChangeHook =>
  ({ doc }) => {
    renovar(etiqueta)
    return doc
  }

export const renovarAoApagar =
  (etiqueta: string): CollectionAfterDeleteHook =>
  ({ doc }) => {
    renovar(etiqueta)
    return doc
  }
