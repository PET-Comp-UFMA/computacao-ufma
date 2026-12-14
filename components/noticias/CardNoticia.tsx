import Image from "next/image";
import Link from "next/link";
import Seta from "@/components/ui/Seta";

export interface NoticiaProps {
    slug: string;
    titulo: string;
    resumo: string;
    data: string;
    curso: string;
    imagemUrl: string;
    tempoLeitura: string;
    conteudo:string[];
}

interface CardNoticiaProps {
    noticia: NoticiaProps;
}
export default function CardNoticia({ noticia }: CardNoticiaProps) {
    return (
        <article className="flex flex-col gap-6 py-8 first:pt-0 md:flex-row md:items-center">
            <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl md:h-40 md:w-64">
                <Image 
                src={noticia.imagemUrl}
                alt={noticia.titulo}
                sizes="(max-width: 768px) 100vw, 256px"
                fill
                className="object-cover" />
            </div>
            <div className="flex-1">
                <p className="mb-1 flex items-center gap-2 text-base text-texto-escuro">
                    <span>{noticia.data}</span>
                    <span>|</span>
                    <span>{noticia.curso}</span>
                </p>
                <h3 className="mt-2 mb-2 text-xl font-bold">
                    {noticia.titulo}
                </h3>
                <p className="text-base opacity-80 line-clamp-2">
                    {noticia.resumo}
                </p>
            </div>
            <Link href={`/noticias/${noticia.slug}`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-verde-claro text-texto-claro focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro"
                aria-label={`Ler notícia: ${noticia.titulo}`}>
                <Seta className="h-5 w-5" />
            </Link>
        </article>
    )
}
