import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

// Avisa o Next que os dados guardados com a etiqueta "grupos" ficaram velhos.
// Com 'max', o próximo visitante ainda recebe a versão antiga (rápida)
// enquanto a nova é gerada por trás; o seguinte já vê a nova.
//
// O revalidateTag só funciona dentro do Next (painel, API). Em scripts
// rodados fora dele (ex.: npx payload run) ele lança um erro; nesse caso
// só ignoramos, porque não há cache do site para renovar ali.
const renovarGrupos = () => {
  try {
    revalidateTag('grupos', 'max')
  } catch {
    // fora do Next: nada a fazer
  }
}

export const renovarGruposAoSalvar: CollectionAfterChangeHook = ({ doc }) => {
  renovarGrupos()
  return doc
}

export const renovarGruposAoApagar: CollectionAfterDeleteHook = ({ doc }) => {
  renovarGrupos()
  return doc
}
