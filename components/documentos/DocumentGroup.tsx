"use client";

import { type Document} from "@/components/documentos/Document";
import DocumentItem from "@/components/documentos/DocumentItem";
import { useId, useState } from "react";

const INITIAL_VISIBLE = 10;

export default function DocumentGroup({ title, documents } : { title: string, documents : Document[] }) {
    const [expanded, setExpanded] = useState(false);
    const listId = useId();

    const hasMore = documents.length > INITIAL_VISIBLE;
    const visible = expanded ? documents : documents.slice(0, INITIAL_VISIBLE);

    return (
        <section className="w-full max-w-3xl rounded-2xl overflow-hidden bg-white">
            <header className="flex flex-wrap items-center justify-between gap-x-4 bg-verde-claro px-4 py-3">
                <h2 className="text-sm font-semibold">{title}</h2>
                {hasMore && (
                    <button 
                        type="button"
                        onClick={() => setExpanded((prev) => !prev)}
                        aria-expanded={expanded}
                        aria-controls={listId}
                        className="min-h-11 cursor-pointer rounded px-2 text-sm font-semibold underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                        {expanded ? "Mostrar menos documentos" : "Mostrar mais documentos"}
                    </button>
                )}
            </header>

            {documents.length === 0 ? (
                <p role="status" className="px-6 py-8 text-center text-sm text-texto-escuro/70">
                    Nenhum documento encontrado.
                </p>
            ) : (
                <ul id={listId} className="px-4 py-2">
                    {visible.map((doc) => (
                        <li key={doc.id}> 
                            <DocumentItem document={doc} /> 
                        </li>
                    ))}
                </ul>
            )
            }
        </section>
    );
}
