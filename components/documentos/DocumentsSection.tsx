"use client";

import { type Document } from "@/components/documentos/Document";
import SectionTitle from "./SectionTitle";
import DocumentGroup from "./DocumentGroup";
import BarraFiltroCurso from "./BarraFiltroCurso";
import { useState } from "react";

export type OpcaoCurso = { valor: string; nome: string }

const cursos: OpcaoCurso[] = [
  { valor: '', nome: 'Todos' },
  { valor: 'abi', nome: 'ABI' },
  { valor: 'cc', nome: 'Ciência da Computação' },
  { valor: 'ia', nome: 'Inteligência Artificial' },
  { valor: 'licenciatura', nome: 'Licenciatura' },
]

export default function DocumentsSection({ sectionTitle, sectionSubtitle, cardTitle, documents } : { sectionTitle : string, sectionSubtitle : string, cardTitle : string, documents : Document[]}) {
    const [busca, setBusca] = useState('')
    const [curso, setCurso] = useState('')

    const filtrados = documents.filter(
        (d) =>
        (!curso || d.curso.includes(curso)) &&
        d.title.toLowerCase().includes(busca.trim().toLowerCase())
    )

    return (
       <>
        <BarraFiltroCurso
            busca={busca}
            onBuscaChange={setBusca}
            curso={curso}
            onCursoChange={setCurso}
            cursos={cursos}
            rotuloBusca="Buscar documentos"
        />
        <section className="flex flex-col items-center mx-20 my-12 gap-10">
            <SectionTitle sectionTitle={sectionTitle} sectionSubtitle={sectionSubtitle} />
            <DocumentGroup title={cardTitle} documents={filtrados} />
        </section>
       </> 
    );
}