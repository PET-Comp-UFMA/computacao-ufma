'use client'

import { useState } from "react";

export type ItemMenu = 'visao-geral' | 'curriculo' | 'documentos' | 'estagio-tcc'

const itens: { id: ItemMenu; rotulo: string }[] = [
  { id: 'visao-geral', rotulo: 'Visão Geral' },
  { id: 'curriculo', rotulo: 'Currículo' },
  { id: 'documentos', rotulo: 'Documentos' },
  { id: 'estagio-tcc', rotulo: 'Estágio TCC' },
]

interface MenuCursoProps {
  ativo?: ItemMenu
}

function MenuCurso({ ativo = 'visao-geral' }: MenuCursoProps) {
  const [atv, setAtv] = useState(ativo);

  return (
    <nav
      aria-label="Menu do curso"
      className="flex h-12 items-center gap-6 overflow-x-auto bg-transparente px-4 text-sm shadow-md md:gap-12.5 md:px-12.5"
    >
      {itens.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={item.id === atv ? 'page' : undefined}
          className={`cursor-pointer whitespace-nowrap text-texto-escuro hover:opacity-70 ${item.id === atv ? 'font-bold' : ''
            }`}
          onClick={() => {
            setAtv(item.id);
          }}
        >
          {item.rotulo}
        </button>
      ))}
    </nav>
  )
}

export default MenuCurso
