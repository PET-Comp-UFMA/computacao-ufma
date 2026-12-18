'use client'

import { useState } from 'react'
import { Card } from '@/components/sobre/equipe/Card'
import type { DocenteCard } from '@/components/sobre/equipe/buscar'

type AbasDocentesProps = {
  ativos: DocenteCard[]
  aposentados: DocenteCard[]
}

export default function AbasDocentes({
  ativos,
  aposentados,
}: AbasDocentesProps) {
    const [aba, setAba] = useState('ativos')

    return (
        <section>
        <nav className="bg-azul-escuro w-full h-15  flex gap-10 px-6 items-center">
  
          <button onClick={() => setAba("ativos")} className="text-verde-claro font-sans font-bold h-full flex flex-col justify-between pt-4" >
            <span>Docentes ativos</span>
            <div className={aba == "ativos" ? "w-full h-1.5 bg-verde-claro rounded-t-full" : "h-1.5"}></div>
          </button>
  
          <button onClick={() => setAba("aposentados")} className="text-verde-claro font-sans font-bold h-full flex flex-col justify-between pt-4" >
            <span>Docentes aposentados</span>
            <div className={aba == "aposentados" ? "w-full h-1.5 bg-verde-claro rounded-t-full" : "h-1.5"}></div>
          </button>
          
        </nav>
        { aba == "ativos" ?
         (<div className='flex-col bg-azul-escuro/95'>
            <div className="flex flex-row flex-wrap items-center justify-center">
              {ativos.map((docente, index) => (
                <Card key={index} {...docente} tema="escuro" />
              ))}
            </div>
        </div>)
        :
         (<div className='flex-col bg-azul-escuro/95'>
            <div className="flex flex-row flex-wrap items-center justify-center">
              {aposentados.map((docente, index) => (
                <Card key={index} {...docente} tema="escuro" />
              ))}
            </div>
        </div>)
        }
        
      </section>
    )
}

