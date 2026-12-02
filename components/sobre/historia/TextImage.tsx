import Image from "next/image"
import TextoSimples from "./SimpleText";
import DropdownCursos, {Curso} from "../../ui/Dropdown";
type Texto = {
    titulo: string;
    conteudo:string;
}
type Imagem = {
    fonte:string;
    alt: string;
    tamanho: number;
    largura: number;

}
type Dropdown={
    cursosDropdown: Curso[];
    tituloDropdown: string;
}
type TextoImagem ={
    texto:Texto;
    imagem:Imagem;
    inverter?: boolean;
    dropdown?:Dropdown;
}
export default function TextImage({texto:{titulo,conteudo},
                                    imagem:{fonte,alt,tamanho,largura},
                                    inverter,
                                    dropdown
                                  }:TextoImagem){
    return(
    <section className="py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-2 md:gap-12">    
            <div className={inverter ? "md:order-2":""}>
                <TextoSimples titulo={titulo} conteudo={conteudo}/>
                {dropdown &&(
                    <div className="py-4">
                        <DropdownCursos Nome={dropdown.tituloDropdown} Cursos={dropdown.cursosDropdown}/>      
                    </div>
                )}
                
            </div>
            
            <Image src={fonte}
                width={largura}
                height={tamanho}
                alt={alt}
                className="h-64 w-full rounded-2xl object-cover shadow-md md:h-80"
            />
        </div>
    </section>
    )
}

