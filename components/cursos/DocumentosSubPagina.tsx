import DocumentItem from "../documentos/DocumentItem";
import { documentos } from "./Documents";
import EstruturaCurricular, {
    type CorCurso,
} from './EstruturaCurricular';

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

export function DocumentosSubPagina({ dados }: ConteudoCursoProps) {
    return (
        <section className="mx-auto w-full max-w-3xl rounded-2xl overflow-hidden bg-white">
            <header className="bg-azul-escuro">
                <h2 className="text-xl font-semibold px-6 py-5 text-left text-verde-claro">
                    Documentos
                </h2>
            </header>
            <ul className="px-4 py-2">
                {documentos.map((doc) => (
                    doc.curso.includes(`${dados.cor}`) &&
                    <li key={doc.id}>
                        <DocumentItem document={doc} />
                    </li>
                ))}
            </ul>
        </section>
    );
}