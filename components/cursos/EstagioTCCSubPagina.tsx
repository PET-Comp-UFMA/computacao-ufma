import DocumentItem from "../documentos/DocumentItem";
import { documentos } from "./Documents";

export function EstagioTCCSubPagina() {

    const regulamentos = documentos.find(
        (categoria) => categoria.id === "regulamentos"
    );

    if (!regulamentos) return null;

    return (
        <section className="mx-auto w-full max-w-3xl rounded-2xl overflow-hidden bg-white">
            <header className="bg-azul-escuro">
                <h2 className="text-xl font-semibold px-6 py-5 text-left text-verde-claro">
                    {regulamentos.titulo}
                </h2>
            </header>
            <ul className="px-4 py-2">
                {regulamentos.documentos.map((doc) => (
                    <li key={doc.id}>
                        <DocumentItem document={doc} />
                    </li>
                ))}
            </ul>
        </section>
    );
}