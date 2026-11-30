'use client'

import { useId, useRef } from 'react'

export type OpcaoCurso = { valor: string; nome: string }

type Props = {
  busca: string
  onBuscaChange: (valor: string) => void
  curso: string
  onCursoChange: (valor: string) => void
  cursos: OpcaoCurso[]
  rotuloBusca?: string
}

export default function BarraFiltroCurso({ busca, onBuscaChange, curso, onCursoChange, cursos, rotuloBusca = 'Buscar' }: Props) {
  const buscaRef = useRef<HTMLInputElement>(null)
  const buscaId = useId()

  return (
    <div className="flex min-h-[50px] items-center justify-center gap-[19px] px-5 py-[11px] shadow-md max-[1250px]:flex-wrap max-[760px]:gap-4 max-[760px]:py-4">
      <div className="relative h-7 w-[300px] flex-[0_1_300px] rounded-[5px] bg-texto-claro" role="search">
        <svg className="pointer-events-none absolute left-2 top-1.5 size-4 text-texto-escuro/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg>
        <label htmlFor={buscaId} className="sr-only">{rotuloBusca}</label>
        <input className="relative h-7 w-full rounded-[5px] bg-transparent px-7 text-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro [&::-webkit-search-cancel-button]:hidden" ref={buscaRef} id={buscaId} type="search" value={busca} onChange={event => onBuscaChange(event.target.value)} />
        {busca && <button type="button" className="absolute right-[3px] top-0 h-7 w-[25px] text-xl text-texto-escuro cursor-pointer disabled:cursor-not-allowed enabled:hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro" aria-label="Limpar busca" onClick={() => { onBuscaChange(''); buscaRef.current?.focus() }}>×</button>}
      </div>
      <div className="flex flex-wrap items-center gap-[19px] max-[760px]:justify-center max-[760px]:gap-2.5" role="group" aria-label="Filtrar por curso">
        {cursos.map(item => (
          <button key={item.valor} type="button" className="shrink-0 rounded-[5px] bg-verde-claro/50 px-[25px] py-1.5 text-xs leading-3 font-normal text-texto-escuro aria-pressed:min-h-7 aria-pressed:bg-verde-claro aria-pressed:font-medium max-[760px]:min-h-8 max-[760px]:px-4 cursor-pointer disabled:cursor-not-allowed enabled:hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro" aria-pressed={curso === item.valor} onClick={() => onCursoChange(item.valor)}>{item.nome}</button>
        ))}
      </div>
    </div>
  )
}