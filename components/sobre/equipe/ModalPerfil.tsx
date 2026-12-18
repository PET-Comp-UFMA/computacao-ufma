'use client';
import { useEffect } from 'react';
import Image from 'next/image';

interface Docente {
    nome: string;
    imagem: string;
    coordenacao: string;
    atividade: string;
    linkedin: string;
    lattes: string;
    email: string;
    descricao?: string;
    formacao?: string;
    areasInteresse?: string[];
}

interface ModalPerfilProps {
    docente: Docente;
    onFechar: () => void;
}

export function ModalPerfil({docente, onFechar}: ModalPerfilProps){
    useEffect(() => {
        const anterior = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const fecharEsc = (e: KeyboardEvent) =>{
            if(e.key == "Escape"){
                onFechar();
            }
        }
        window.addEventListener('keydown',fecharEsc);
        return () => {
            document.body.style.overflow = anterior;
            window.removeEventListener('keydown', fecharEsc);
        };
    }, [onFechar]);
    return(
        <div onClick={onFechar} className ="fixed inset-0 z-50 flex items-center justify-center bg-black/60" >
            <div onClick={(e) => e.stopPropagation()} className = "relative flex max-h-[90vh] w-full max-w-301.75 overflow-y-auto rounded-3xl bg-azul-escuro">
                <button type="button" aria-label="Fechar perfil" onClick={onFechar} className="absolute top-8.5 flex left-10 h-11 w-12.5 items-center justify-center rounded-2xl bg-verde-claro transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <svg className="size-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                        <path d="m6 6 12 12M6 18 18 6" />
                    </svg>
                </button>
                <section className = "w-62.5 shrink-0 p-10 pt-28">
                    <div className = "relative aspect-3/4 w-full overflow-hidden rounded-2xl">
                        <Image src={docente.imagem}
                         alt={`Foto de ${docente.nome}`}
                        width={500}
                        height={667}
                        unoptimized
                        className="h-full w-full object-cover"
                        />
                    </div>
                    <div className = "mt-4 flex flex-row gap-2.5 w-28 p-1">
                        {docente.linkedin && (
                            <a href={docente.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block transition-transform duration-200 hover:scale-110 focus-visible:scale-110">
                                <Image  src="/icons/linkedin.svg" alt="LinkedIn" width={25} height={25} />
                            </a>
                        )}
                        {docente.lattes && (
                            <a href={docente.lattes} target="_blank" rel="noopener noreferrer" className="inline-block transition-transform duration-200 hover:scale-110 focus-visible:scale-110">
                                <Image  src="/icons/lattes.svg" alt="Lattes" width={25} height={25}/>
                            </a>
                        )}
                        {docente.email && (
                            <a href={`mailto:${docente.email}`} className="inline-block transition-transform duration-200 hover:scale-110 focus-visible:scale-110">
                                <Image src="/icons/gmail.svg" alt="E-mail" width={25} height={25}/>
                            </a>
                        )}
                    </div>
                </section>
                <section className = "flex-1 p-10 pt-28">
                    <section className = "border-b border-verde-claro py-4">
                        <h2 className=" text-3xl font-medium text-texto-claro">{docente.nome}</h2>
                        <p className =" text-lg text-verde-claro">{docente.coordenacao} • {docente.atividade}</p>
                    </section>
                    <section className = "border-b border-verde-claro pt-8 pb-10">
                        <h3 className=" text-3xl font-medium text-texto-claro">Descrição Pessoal</h3>
                        <p className ="mt-3  text-lg text-texto-claro">{docente.descricao}</p>
                    </section>
                    <section className = "border-b border-verde-claro pt-8 pb-10">
                        <h3 className=" text-3xl font-medium text-texto-claro">Formação</h3>
                        <p className ="mt-3  text-lg text-texto-claro">{docente.formacao}</p>
                    </section>
                    <section className="border-b border-verde-claro pt-8 pb-10">
                        <h3 className=" text-3xl font-medium text-texto-claro">Áreas de Interesse</h3>
                        <ul className="mt-3 flex flex-wrap gap-3">
                            {docente.areasInteresse?.map((area) => (
                                <li key={area} className="rounded-full border border-verde-claro px-4 py-1 text-sm text-verde-claro bg-verde-forte ">
                                    {area}
                                </li>
                            ))}
                        </ul>
                    </section>
                </section>
            </div>
        </div>
        
    );
}
