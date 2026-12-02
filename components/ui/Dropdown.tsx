import Link from "next/link";
import Image from "next/image";
export type Curso ={
    nome:string;
    link: string;
}
export default function DropdownCursos({Nome,Cursos}:{Nome:string; Cursos:Curso[]}){
    return(
        <details className="group relative inline-block px-2 text-texto-claro">
            <summary className="flex cursor-pointer items-center gap-2 rounded-full bg-azul-escuro px-2 py-1.5 font-semibold list-none ">
                {Nome}
                <Image
                    src="/icons/seta.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="group-open:rotate-90"
                />
            </summary>
            <ul className="absolute left-0 z-20 mt-2 min-w-full rounded-2xl bg-azul-escuro p-2 shadow-lg">
                {Cursos.map((curso)=>(
                    
                    <li key={curso.link} className="px-1.5 py-1  hover:bg-texto-escuro/10">
                        <Link
                            href={curso.link}
                            className="block whitespace-nowrap rounded-xl text-sm py-2"
                        >{curso.nome}</Link>
                        <span className="mx-auto block h-px w-auto bg-texto-claro"></span>
                    </li>
                ))}
                
            </ul>
            
        </details>
    )
}
