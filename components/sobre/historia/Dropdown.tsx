import Link from "next/link";
import IndicadorExpansao from '@/components/ui/IndicadorExpansao';
export type Curso ={
    nome:string;
    link: string;
}
export default function DropdownCursos({Nome,Cursos}:{Nome:string; Cursos:Curso[]}){
    return(
        <details className="group relative inline-block px-2 text-texto-claro">
            <summary className="flex cursor-pointer items-center gap-2 rounded-full bg-verde-claro px-2 py-1.5 font-semibold list-none ">
                {Nome}
                <IndicadorExpansao />
            </summary>
            <ul className="absolute left-0 z-20 mt-2 min-w-full rounded-2xl bg-verde-claro p-2 shadow-lg">
                {Cursos.map((curso)=>(
                    
                    <li key={curso.link} className="px-1.5 py-1  hover:bg-texto-escuro/10">
                        <Link
                            href={curso.link}
                            className="block whitespace-nowrap rounded-xl text-sm py-2"
                        >{curso.nome}</Link>
                        <span className="mx-auto block h-px w-auto bg-white"></span>
                    </li>
                ))}
                
            </ul>
            
        </details>
    )
}
