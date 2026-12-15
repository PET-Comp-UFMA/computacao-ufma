"use client";

import { type Document } from "@/components/documentos/Document";
import DocumentItem from "@/components/documentos/DocumentItem";
import { useId, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'

const INITIAL_VISIBLE = 10;

export default function DocumentGroup({ title, documents, aberto, onToggle }: { title: string, documents: Document[], aberto: boolean, onToggle: () => void }) {
    const [expanded, setExpanded] = useState(false);
    const listId = useId();

    const hasMore = documents.length > INITIAL_VISIBLE;
    const visible = expanded ? documents : documents.slice(0, INITIAL_VISIBLE);

    return (

        <section className="w-full max-w-3xl rounded-2xl overflow-hidden bg-texto-claro">

            <header className="bg-verde-claro">
                <h2 className="text-sm font-semibold">
                    <button

                        type="button"
                        onClick={() => onToggle()}
                        aria-expanded={aberto}
                        aria-controls={listId}

                        className="flex w-full items-center justify-between px-4 py-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
<<<<<<< HEAD
                    >
                        <span>{title}</span>
                        <ChevronDown
                            size={18}
                            aria-hidden="true"
                            className={`transition-transform duration-200 ${aberto ? "rotate-180" : ""}`}
=======
                >
                    <span>{title}</span>
                    <FontAwesomeIcon
                        icon={faChevronDown}
                        aria-hidden="true"
                        className={`text-[18px] transition-transform duration-200 ${aberto ? "rotate-180" : ""}`}

>>>>>>> main
                        />

                    </button>
                </h2>
            </header>

            {aberto && (
                <>
                    <ul id={listId} className="px-4 py-2">
                        {visible.map((doc) => (
                            <li key={doc.id}>
                                <DocumentItem document={doc} />
                            </li>
                        ))}
                    </ul>

                    {hasMore && (
                        <div className="px-4 pb-3 pt-1 text-center">
                            <button
                                type="button"
                                onClick={() => setExpanded((prev) => !prev)}
                                className="text-sm font-medium text-verde-escuro hover:underline cursor-pointer"
                            >
                                {expanded ? "Ver menos" : `Ver todos (${documents.length})`}
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
