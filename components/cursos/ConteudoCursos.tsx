'use client'

import { useState } from 'react';
import MenuCurso, { ItemMenu } from './MenuCurso';
import EstruturaCurricular, {
    type CorCurso,
} from './EstruturaCurricular';
import VisaoGeral from '@/components/cursos/VisaoGeral';
import { DocumentosSubPagina } from './DocumentosSubPagina';
import { EstagioTCCSubPagina } from './EstagioTCCSubPagina';

interface DadosCurso {
    cor: CorCurso
    obrigatorias: number
    optativas: number
    complementares: number
    urlSigaa: string
    sobre: string[]
}

interface ConteudoCursoProps {
    dados: DadosCurso
}

export default function ConteudoCursos({ dados }: ConteudoCursoProps) {
    const [abaAtiva, setAbaAtiva] = useState<ItemMenu>('visao-geral');

    return (
        <>
            <MenuCurso ativo={abaAtiva} aoMudar={setAbaAtiva} />

            <div className="mx-auto max-w-6xl space-y-15 px-4 py-8">

                {abaAtiva === 'visao-geral' && <VisaoGeral dados={dados} />}

                {abaAtiva === 'curriculo' && (
                    <EstruturaCurricular
                        cor={dados.cor}
                        obrigatorias={dados.obrigatorias}
                        optativas={dados.optativas}
                        complementares={dados.complementares}
                        urlSigaa={dados.urlSigaa}
                    />
                )}

                {abaAtiva === 'documentos' && (
                    <section className="p-8">
                        <DocumentosSubPagina dados={dados} />
                    </section>
                )}

                {abaAtiva === 'estagio-tcc' && (
                    <section className="p-8">
                        <EstagioTCCSubPagina />
                    </section>
                )}
            </div >
        </>
    );
}