"use client";

import { type SecaoDocumentos } from "@/components/documentos/Document";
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

export default function DocumentsSection({ sectionTitle, sectionSubtitle, secoes } : { sectionTitle : string, sectionSubtitle : string, secoes: SecaoDocumentos[]}) {
    const [busca, setBusca] = useState('')
    const [curso, setCurso] = useState('')
    const [secoesFechadas, setSecoesFechadas] = useState<Record<string,boolean>>({});

    const termo = busca.trim().toLowerCase()

    const secoesFiltradas = secoes
        .map((secao) => ({
            ...secao, documentos: secao.documentos.filter(
                (d) =>
                (!curso || d.curso.includes(curso)) &&
                d.title.toLowerCase().includes(termo)
            )
        }))
    .filter((secao) => secao.documentos.length > 0)

    return (
       <>
        <BarraFiltroCurso
            busca={busca}
            onBuscaChange={(controladorVersao) => {setBusca(controladorVersao); setSecoesFechadas({});}}
            curso={curso}
            onCursoChange={(controladorVersao) => {setCurso(controladorVersao); setSecoesFechadas({});}}
            cursos={cursos}
            rotuloBusca="Buscar documentos"
        />
        <section className="flex flex-col items-center mx-20 my-12 gap-10">
            <SectionTitle sectionTitle={sectionTitle} sectionSubtitle={sectionSubtitle} />
            {secoesFiltradas.length === 0 ? (
                <p role="status" className="px-6 py-8 text-center text-sm text-texto-escuro/70">
                    Nenhum documento encontrado.
                </p>    
            ) : (
            secoesFiltradas.map((secao) => (
                <DocumentGroup
                    key={secao.id}
                    title={secao.titulo}
                    documents={secao.documentos}
                    aberto={!secoesFechadas[secao.id]}
                    onToggle={()=> setSecoesFechadas((prev) => ({...prev, [secao.id]: !prev[secao.id]}))}
                />
            ))
            )}
        </section>
       </> 
    );
}